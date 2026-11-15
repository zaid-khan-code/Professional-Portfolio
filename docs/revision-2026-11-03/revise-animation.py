from pathlib import Path
p=Path('src/animation/types.ts');s=p.read_text();s=s.replace('  | "FINALIZING"','  | "FINALIZING"\n  | "RETURNING_TO_TOP"\n  | "DOCKING_TO_REPLAY"');s=s.replace('  error?: string;','  error?: string;\n  docked?: number;');p.write_text(s)
p=Path('src/animation/CursorAgent.ts');s=p.read_text();s="import {agentIdentity} from './identities';\n"+s;s=s.replace('  x = 0;','  identity = agentIdentity(this.id);\n  scale=1;\n  docked=false;\n  x = 0;');p.write_text(s)
