"""Synthetic transaction reference; NOT the selected browser storage implementation."""
import sqlite3, tempfile, json
from pathlib import Path
SCHEMA='''PRAGMA foreign_keys=ON;
CREATE TABLE concept(id TEXT PRIMARY KEY, rev INTEGER NOT NULL DEFAULT 0);
CREATE TABLE expression(id TEXT PRIMARY KEY, concept_id TEXT NOT NULL REFERENCES concept(id), lang TEXT NOT NULL, form TEXT NOT NULL, verified INTEGER NOT NULL DEFAULT 0, UNIQUE(concept_id,lang,form));
CREATE TABLE batches(id TEXT PRIMARY KEY, payload TEXT NOT NULL);
CREATE TABLE stage(id TEXT PRIMARY KEY, payload TEXT NOT NULL);'''
checks=0
def check(name, condition):
    global checks
    assert condition, name
    checks+=1; print('PASS',name)
def connect(path):
    db=sqlite3.connect(path,timeout=2); db.execute('PRAGMA foreign_keys=ON'); return db
def dump(db):
    return {t:db.execute('SELECT * FROM '+t+' ORDER BY id').fetchall() for t in ['concept','expression','batches','stage']}
def apply(db,batch,base,form,fail=False):
    payload=json.dumps([base,form],ensure_ascii=False)
    db.execute('BEGIN IMMEDIATE')
    try:
        row=db.execute('SELECT payload FROM batches WHERE id=?',(batch,)).fetchone()
        if row: db.rollback(); return 'replay' if row[0]==payload else 'key-conflict'
        if db.execute('SELECT rev FROM concept WHERE id=?',('c1',)).fetchone()!=(base,): db.rollback(); return 'stale'
        db.execute('INSERT INTO expression VALUES(?,?,?,?,?)',(batch,'c1','en',form,0))
        db.execute('UPDATE concept SET rev=rev+1 WHERE id=?',('c1',))
        db.execute('INSERT INTO batches VALUES(?,?)',(batch,payload))
        if fail: db.execute('INSERT INTO batches VALUES(?,?)',(batch,payload))
        db.commit(); return 'applied'
    except sqlite3.IntegrityError: db.rollback(); return 'aborted'
with tempfile.TemporaryDirectory() as tmp:
    path=Path(tmp)/'test.db'; db=connect(path); db.executescript(SCHEMA)
    check('empty',not dump(db)['concept'])
    db.execute('INSERT INTO stage VALUES(?,?)',('s','pending')); db.commit(); check('stage-isolated',not dump(db)['concept'])
    db.executemany('INSERT INTO concept(id) VALUES(?)',[('c1',),('c2',),('c3',)])
    db.executemany('INSERT INTO expression VALUES(?,?,?,?,?)',[('e1','c1','en','TNF-α',1),('e2','c1','tr','Tümör nekroz faktörü alfa',0),('e3','c2','en','PD',0),('e4','c3','en','PD',0)]);db.commit()
    check('one-concept-many-expressions',db.execute('SELECT count(*) FROM expression WHERE concept_id=?',('c1',)).fetchone()==(2,))
    check('homograph-multiple-concepts',db.execute('SELECT count(DISTINCT concept_id) FROM expression WHERE form=?',('PD',)).fetchone()==(2,))
    check('missing-translation',db.execute('SELECT count(*) FROM expression WHERE concept_id=? AND lang=?',('c2','tr')).fetchone()==(0,))
    try: db.execute('INSERT INTO expression VALUES(?,?,?,?,?)',('orphan','invalid','en','x',0)); db.commit(); valid=False
    except sqlite3.IntegrityError: db.rollback(); valid=True
    check('foreign-key',valid)
    check('apply',apply(db,'b1',0,'TNF-alpha')=='applied')
    check('retry',apply(db,'b1',0,'TNF-alpha')=='replay')
    check('different-payload',apply(db,'b1',0,'IL-1')=='key-conflict')
    check('stale',apply(db,'b2',0,'IL-1')=='stale')
    before=dump(db); check('abort',apply(db,'b2',1,'IL-1',True)=='aborted'); check('atomic',dump(db)==before)
    db2=connect(path); check('two-connections-stale',apply(db,'b2',1,'TNFα')=='applied' and apply(db2,'b3',1,'other')=='stale');db2.close()
    check('verified-field-unchanged',db.execute('SELECT form,verified FROM expression WHERE id=?',('e1',)).fetchone()==('TNF-α',1))
    before=dump(db); dst=connect(Path(tmp)/'backup.db'); db.backup(dst);check('backup-roundtrip',dump(dst)==before);dst.close();db.close()
    db=connect(path);check('reopen',dump(db)==before);db.close()
print(f'{checks}/16 SQLite reference checks passed')
