#!/usr/bin/env python3
"""Run every test file. Exit code 0 only if all pass."""
import glob,os,subprocess,sys
here=os.path.dirname(os.path.abspath(__file__));bad=[]
for f in sorted(glob.glob(os.path.join(here,'test_*.py'))):
    print('==',os.path.basename(f),flush=True)
    if subprocess.call([sys.executable,f],cwd=here): bad.append(os.path.basename(f))
print('\nall tests passed' if not bad else '\nFAILED: '+', '.join(bad));sys.exit(1 if bad else 0)
