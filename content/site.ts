// All public copy for the site lives in this file.

export type Link = { label: string; href: string };

export type Metric = { value: string; label: string };

// src is a file in images/, encoded by scripts/images.mjs. credit is required for licensed third-party images.
export type ProjectImage = { src: string; alt: string; caption?: string; credit?: Link };

export type Project = {
  // URL fragment for linking to the project, e.g. /#sciml.
  id: string;
  title: string;
  date: string;
  status?: "Ongoing";
  summary: string;
  context?: string;
  stack: string[];
  description: string[];
  metrics?: Metric[];
  metricsNote?: string;
  repo?: string;
  images?: ProjectImage[];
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
  cv: "Matteo_Meciani_CV.pdf",
  bio: "I work on scientific machine learning and high-performance computing. Most of my projects are about making models and numerical code run efficiently on real hardware, from neural operators for fluid simulation to hand-tuned C++ and CUDA kernels.",
  links: [
    { label: "mmeciani@ethz.ch", href: "mailto:mmeciani@ethz.ch" },
    { label: "GitHub", href: "https://github.com/matteomeciani" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mmeciani/" },
  ] satisfies Link[],

  projects: [
    {
      id: "ternary",
      title: "Fast Sparse Ternary Matrix Multiplication",
      date: "Fall 2026",
      status: "Ongoing",
      summary: "C++ and CUDA kernels that turn ternary neural network weights into additions and subtractions.",
      stack: ["C++", "CUDA"],
      description: [
        "Developing **sparse ternary matrix multiplication** kernels for compressed neural networks. With weights restricted to **{−1, 0, +1}**, multiplications become additions and subtractions.",
        "Designing **specialized sparse storage formats**, fusing **bias and PReLU activation** into the computation, and benchmarking across matrix sizes and sparsity levels.",
      ],
      images: [
        {
          src: "ternary-gpu-die.jpg",
          alt: "Close-up die shot of an NVIDIA GPU, showing a grid of streaming multiprocessors in blue and green.",
          caption: "Die shot of an NVIDIA Turing GPU (TU104).",
          credit: { label: "Fritzchens Fritz, CC0", href: "https://commons.wikimedia.org/wiki/File:Nvidia@12nm@Turing@TU104@GeForce_RTX_2080@S_TAIWAN_1841A1_PKYN44.000_TU104-400-A1_DSC06467-DSC06530_-_ZS-retouched_(50914104593).jpg" },
        },
      ],
    },
    {
      id: "sciml",
      title: "Scientific Machine Learning Research",
      date: "Fall 2026",
      status: "Ongoing",
      summary: "Pretraining and transfer learning for neural operators that simulate fluid flows.",
      context: "Prof. Mishra's lab, ETH Zürich. Supervised by Bogdan Raonić.",
      stack: ["PyTorch", "LoRA", "Slurm", "ETH Euler cluster"],
      description: [
        "Studying how well a **pretrained neural operator** for fluid flows transfers to new physics and geometries. Pretraining models on **2D Navier–Stokes and Euler** data and comparing **zero-shot use, full fine-tuning and LoRA** against training from scratch across target data budgets.",
        "For transfer **from 2D to 3D**, diagnosed why zero-shot transfer fails, unified the datasets' axis conventions, and designed a **pretraining augmentation** that lowered the fine-tuned 3D error.",
      ],
      images: [
        {
          src: "fluid-vortex-street.jpg",
          alt: "Satellite photo of a von Kármán vortex street: a trail of alternating swirls in a cloud layer downwind of an island.",
          caption: "A von Kármán vortex street in clouds downwind of an island.",
          credit: { label: "Robert Cahalan, NASA/GSFC, public domain", href: "https://commons.wikimedia.org/wiki/File:Vortex-street-1.jpg" },
        },
      ],
    },
    {
      id: "apertus",
      title: "Apertus-8B LoRA Fine-Tuning",
      date: "Fall 2025",
      summary: "LoRA fine-tuning of Apertus-8B for medical exam questions on 12 GH200 GPUs at CSCS.",
      context: "Large-Scale AI Engineering, ETH Zürich.",
      stack: ["PyTorch", "Hugging Face", "LoRA", "Slurm", "CSCS Alps"],
      description: [
        "Fine-tuned **Apertus-8B Instruct** with **LoRA** to answer multiple-choice medical exam questions, with distributed training across **12 NVIDIA GH200 GPUs** on the CSCS Alps supercomputer.",
        "Worked on the **supervised fine-tuning** code, including model loading, updated the **Slurm** training jobs, and wrote the cluster setup guide.",
      ],
      metrics: [
        { value: "8B", label: "parameter model adapted with LoRA" },
        { value: "12", label: "NVIDIA GH200 GPUs across 3 nodes" },
        { value: "4,500", label: "training examples" },
        { value: "45 min", label: "for three training epochs" },
      ],
      metricsNote: "Measured on the CSCS Alps supercomputer.",
      repo: "https://github.com/matteomeciani/apertus-8b-finetuning",
      images: [
        {
          src: "apertus-alps.jpg",
          alt: "A row of HPE Cray cabinets printed with a snowy mountain panorama and the word ALPS.",
          caption: "The Alps supercomputer at CSCS.",
          credit: { label: "Lorenzururu, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:ItWikiCon_2026_-_The_Alps_Supercomputer_at_CSCS.jpg" },
        },
      ],
    },
    {
      id: "ahe",
      title: "Fast Adaptive Histogram Equalization",
      date: "June 2026",
      summary: "Code-generated AVX2 kernels for exact adaptive histogram equalization.",
      context: "Advanced Systems Lab, ETH Zürich.",
      stack: ["C", "AVX2", "Python code generation"],
      description: [
        "Profiled the **sliding-window histogram** kernels, found type-conversion and data-dependency bottlenecks, and sped up the local rank (CDF) computation with **four independent accumulators**. Also refactored the **Python code generator** and added integer-operation counters and plotting scripts for the performance analysis.",
      ],
      metrics: [
        { value: "55.03", label: "cycles per pixel, generated AVX2 kernel" },
        { value: "10.8×", label: "faster than the scalar baseline" },
        { value: "3.5×", label: "faster than hand-written AVX2" },
        { value: "16.8×", label: "faster than baseline with NEON on Apple M3 Pro" },
      ],
      metricsNote:
        "AVX2 figures: Intel Core i7-1360P, 4096 × 4096 image, radius 32. NEON: 10,000 × 10,000 image, radius 128.",
      repo: "https://github.com/matteomeciani/ahe-codegen",
      images: [
        {
          src: "ahe-before-after.png",
          alt: "Grayscale photo of a river valley, shown before and after exact adaptive histogram equalization, which brings out detail in the fog and trees.",
          caption: "Input image and exact AHE output with window radius 24.",
        },
      ],
    },
    {
      id: "cnn",
      title: "C++ CNN Inference Optimization",
      date: "Summer 2026",
      summary: "Nine C++ versions of CNN inference on one Arm core, down to 0.33 ms per image.",
      context: "High Performance Computing for Weather and Climate, ETH Zürich.",
      stack: ["C++", "ARM NEON", "PyTorch"],
      description: [
        "Implemented a CNN forward pass **nine ways** in C++, from direct convolution loops to **im2col + GEMM** and **hand-written NEON kernels**, benchmarked them on a single **Arm Neoverse V2** core, and validated each against PyTorch on **10,000 MNIST images**.",
        "Trained the PyTorch model, exported its weights, built the C++ benchmark driver, optimized the convolution loops and implemented the NEON kernel.",
      ],
      metrics: [
        { value: "9", label: "C++ inference variants" },
        { value: "10,000", label: "MNIST images validated against PyTorch" },
        { value: "13.46×", label: "reduction in CPU cycles" },
        { value: "0.33 ms", label: "inference latency on one Neoverse V2 core" },
      ],
      metricsNote: "Batch size 1 on one NVIDIA Grace (Arm Neoverse V2) core.",
      repo: "https://github.com/matteomeciani/cnn-cpp-vs-pytorch",
      images: [
        {
          src: "cnn-feature-maps.png",
          alt: "3D visualization of a convolutional network classifying a handwritten 7: rows of feature maps connected by lines, layer by layer.",
          caption: "Feature maps of a CNN reading a handwritten 7, layer by layer.",
          credit: { label: "Terence Broad, Topological visualisation of a CNN (2016)", href: "https://terencebroad.com/works/cnn-vis" },
        },
        {
          src: "cnn-cajal-retina.jpg",
          alt: "Ink drawing of retinal neurons: rows of photoreceptors connected downward through layers of cells with branching dendrites.",
          caption: "Ramón y Cajal's drawing of the layered neurons of the retina.",
          credit: { label: "Wellcome Collection, CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:Line_drawing_of_the_retina_Wellcome_L0040596.jpg" },
        },
      ],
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
    {
      title: "Effective High-Performance Computing & Data Analytics Summer School",
      org: "CSCS",
      date: "July 2026",
      detail:
        "GPU architectures, CUDA programming, profiling with NVIDIA Nsight Systems and Nsight Compute, memory management and GPU-accelerated communication libraries.",
    },
  ] satisfies Entry[],
};
