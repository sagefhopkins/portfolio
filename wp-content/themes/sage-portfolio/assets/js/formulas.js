(function() {
  const formulas = [
    "∂ψ/∂t = -iĤψ   ░░░   E = mc²   ░░░   ∇×B = μ₀J + μ₀ε₀∂E/∂t",
    "SHA-256(x) → H(x)   ░░░   AES-128   ░░░   RSA(p,q) = n",
    "λf.(λx.f(x x))(λx.f(x x))   ░░░   O(n log n)   ░░░   P ≠ NP",
    "▓▒░ TCP/SYN → SYN-ACK → ACK ░▒▓   ░░░   HTTPS:443   ░░░   SSH:22",
    "∫₀^∞ e^(-x²)dx = √π/2   ░░░   ΔG = ΔH - TΔS   ░░░   F = ma",
    "root@lab:~$ nmap -sV --script=vuln   ░░░   chmod 700   ░░░   sudo -l",
    "while(true) { innovate(); break_things(); rebuild_better(); }",
    "0x4141414141   ░░░   buffer[256]   ░░░   ROP → gadget chain → shell",
    "C₆H₅COOH → benzoic acid   ░░░   2H₂ + O₂ → 2H₂O   ░░░   pH = -log[H⁺]",
  ];

  const bg = document.getElementById('formulasBg');
  if (!bg) return;

  formulas.forEach(function(f, i) {
    var line = document.createElement('div');
    line.className = 'formula-line';
    line.textContent = f;
    line.style.top = (i / formulas.length) * 100 + '%';
    line.style.animationDelay = -i * 7 + 's';
    line.style.animationDuration = 50 + Math.random() * 30 + 's';
    bg.appendChild(line);
  });
})();
