from pathlib import Path
p=Path('src/components/Portfolio.tsx');s=p.read_text(encoding="utf-8-sig");a=s.index('            <B className="hero-manifesto">');b=s.index('            {[',a);s=s[:a]+s[b:];s=s.replace('/assets/portrait-desk-cutout.png','/assets/portrait-clean-cutout.png').replace('Zaid Khan with his desk, laptop, microphone, flag and chair','Zaid Khan with laptop, microphone, flag, books and chair');p.write_text(s,encoding="utf-8")

