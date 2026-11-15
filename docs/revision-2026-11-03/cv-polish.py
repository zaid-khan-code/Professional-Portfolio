from pathlib import Path
p=Path('docs/revision-2026-11-03/create-cv.py');s=p.read_text();s=s.replace("add('<b>Contribution:</b> '+esc(p['contribution']));add('<b>Implementation:</b> '+esc(p['architecture']));", "add('<b>Contribution:</b> '+esc(p['contribution'] if p['number']!='03' else 'Built a workshop-management application covering operational and financial workflows.'));add('<b>Implementation:</b> '+esc(p['architecture'] if p['number']!='03' else 'Workshop application interface with vehicle, vendor, service and accounting workflows. Backend source is private.'));")
s=s.replace("add('<b>Demo scope:</b> '+esc(p['demoNote']))", "add('<b>Demo scope:</b> '+esc(p['demoNote'] if p['number']!='03' else 'Public workshop demonstration; backend source is not published.'))")
s=s.replace(' No new live-showcase or solo-ownership claim is made.','')
p.write_text(s)
