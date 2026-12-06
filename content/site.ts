// All public copy for the site lives in this file.

export type Link = { label: string; href: string };

export type Metric = { value: string; label: string };

export type Project = {
  title: string;
  date: string;
  status?: "Ongoing";
  context?: string;
  stack: string[];
  description: string[];
  result?: string;
  repo?: string;
};

export type Entry = {
  title: string;
  org: string;
  date: string;
  detail: string;
};

export const site = {
  url: "https://matteomeciani.github.io",
  name: "Matteo Meciani",
  role: "MSc in Computational Science and Engineering, ETH Zürich",
  location: "Zürich",
  bio: "I work on scientific machine learning and high-performance computing. Most of my projects are about making models and numerical code run efficiently on real hardware, from neural operators for 3D geometry to hand-tuned C++ and CUDA kernels.",
  links: [
    { label: "mmeciani@ethz.ch", href: "mailto:mmeciani@ethz.ch" },
    { label: "GitHub", href: "https://github.com/matteomeciani" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mmeciani/" },
  ] satisfies Link[],

  featured: {
    title: "C++ CNN Inference Optimization",
    date: "Summer 2026",
    stack: ["C++", "ARM NEON", "PyTorch"],
    description: [
      "I implemented and benchmarked nine C++ variants of CNN inference on a single Arm Neoverse V2 core, and validated the numerical correctness of each against PyTorch on 10,000 MNIST images.",
      "The fastest variant uses ARM NEON intrinsics and register blocking.",
    ],
    metrics: [
      { value: "9", label: "C++ inference variants" },
      { value: "10,000", label: "MNIST images validated against PyTorch" },
      { value: "13.46×", label: "reduction in CPU cycles" },
      { value: "0.33 ms", label: "inference latency on one Neoverse V2 core" },
    ] satisfies Metric[],
    repo: "https://github.com/matteomeciani/cnn-hpc4wc",
  },

  projects: [
    {
      title: "Fast Sparse Ternary Matrix Multiplication",
      date: "Fall 2026",
      status: "Ongoing",
      stack: ["C++", "CUDA"],
      description: [
        "I'm developing sparse ternary matrix multiplication kernels for compressed neural networks. With weights restricted to {−1, 0, +1}, multiplications become additions and subtractions.",
        "I'm designing specialized sparse storage formats, fusing bias and PReLU activation into the computation, and benchmarking across matrix sizes and sparsity levels.",
      ],
    },
    {
      title: "HALO: Hierarchical Anchored Latent Operator",
      date: "Fall 2026",
      status: "Ongoing",
      context: "Semester research, Prof. Mishra's lab, ETH Zürich. Supervised by Bogdan Raonić.",
      stack: ["PyTorch", "Euler HPC cluster"],
      description: [
        "HALO is a geometry-aware neural operator for regression and diffusion on irregular 3D point clouds. I'm investigating anchor-based tokenization, hierarchical attention and continuous field decoding, and training and evaluating the models on ETH's Euler cluster.",
      ],
    },
    {
      title: "Fast Adaptive Histogram Equalization",
      date: "June 2026",
      context: "Team project, ETH Zürich.",
      stack: ["AVX2", "Python code generation"],
      description: [
        "I profiled the sliding-window histogram kernels, found type-conversion and data-dependency bottlenecks, and sped up the CDF computation with four independent accumulators. I also contributed to the team's Python code generator for exact grayscale equalization.",
      ],
      result:
        "Team result: the generated AVX2 kernel reached 55.03 cycles/pixel on a 4096 × 4096 image, 10.8× faster than the scalar baseline and 3.5× faster than hand-written AVX2.",
    },
    {
      title: "Apertus-8B LoRA Fine-Tuning",
      date: "Fall 2025",
      stack: ["PyTorch", "Hugging Face", "LoRA", "CSCS Alps"],
      description: [
        "I fine-tuned the Swiss AI Apertus-8B language model on a medical dataset with LoRA and evaluated it on clinical benchmarks. Training ran on the CSCS Alps Clariden GPU cluster.",
      ],
      repo: "https://github.com/matteomeciani/apertus-finetuning",
    },
  ] satisfies Project[],

  experience: [
    {
      title: "Teaching Assistant",
      org: "ETH Zürich",
      date: "2026 – present",
      detail:
        "Programming Techniques for Scientific Simulations (Dr. Roger Käppeli). I mentor about 100 BSc and MSc students in weekly C++ and Python exercises and taught the course's C++ crash course.",
    },
  ] satisfies Entry[],

  education: [
    {
      title: "MSc Computational Science and Engineering",
      org: "ETH Zürich",
      date: "2025 – 2027",
      detail: "Focus on scientific ML, large-scale AI engineering and high-performance computing.",
    },
    {
      title: "BSc Mathematical Engineering",
      org: "Politecnico di Milano",
      date: "2022 – 2025",
      detail: "110/110 with honours. Erasmus exchange at Universidad Politécnica de Madrid.",
    },
  ] satisfies Entry[],
};
