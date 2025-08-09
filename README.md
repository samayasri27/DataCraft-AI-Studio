# DataCraft Studio

A comprehensive data science platform built with React and TypeScript that enables users to clean, explore, analyze, and visualize datasets through an intuitive no-code interface.

![React](https://img.shields.io/badge/React-18.3.1-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue) ![Vite](https://img.shields.io/badge/Vite-5.4.1-purple) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.11-teal)

## 🎯 Project Overview

DataCraft Studio is a modern web application that democratizes data science by providing a user-friendly interface for complex data operations. Built with performance and usability in mind, it offers professional-grade features without requiring any coding knowledge.

## ✨ Key Features

### 📊 **Data Management**
- **Multi-format Support**: CSV and Excel file upload with drag-and-drop interface
- **Sample Datasets**: Pre-loaded datasets (Titanic, Stock Market, HR Analytics) for exploration
- **Real-time Preview**: Interactive data table with pagination, sorting, and filtering
- **Smart Detection**: Automatic data type inference and statistical profiling

### 🧹 **Data Cleaning & Quality**
- **Missing Value Handling**: Multiple imputation strategies (mean, median, mode, forward-fill)
- **Duplicate Detection**: Intelligent duplicate identification and removal
- **Data Validation**: Automated quality checks with actionable recommendations
- **Type Conversion**: Seamless data type transformations with validation

### 🔧 **Feature Engineering**
- **Column Operations**: Create new features using mathematical operations
- **Data Aggregation**: Group-by operations with multiple aggregation functions
- **Text Processing**: String manipulation and text feature extraction
- **Date/Time Features**: Extract temporal features (year, month, day, etc.)

### 📈 **Advanced Visualizations**
- **Interactive Charts**: Bar charts, line plots, scatter plots, histograms, box plots
- **Statistical Plots**: Correlation matrices, distribution analysis, outlier detection
- **Customizable Design**: Full control over colors, labels, axes, and styling
- **Export Options**: Save visualizations as PNG, SVG, or interactive HTML

### 🔍 **Data Analytics**
- **Pattern Discovery**: Automated statistical analysis and correlation detection
- **Visualization Recommendations**: Suggested optimal chart types based on data characteristics
- **Cleaning Suggestions**: Intelligent data quality improvement recommendations
- **Comprehensive Reports**: Detailed dataset summaries and analysis insights

### 🧠 **Machine Learning Studio**
- **No-Code ML**: Build and train models without programming
- **Algorithm Selection**: Automatic algorithm recommendation based on data and target
- **Model Evaluation**: Comprehensive metrics (accuracy, precision, recall, F1, R², RMSE)
- **Feature Importance**: Understand which variables drive predictions
- **Model Export**: Download trained models and prediction results

### 📋 **Workflow Management**
- **Pipeline Tracking**: Complete history of all data transformations
- **Undo/Redo**: Revert any operation with one-click functionality
- **Operation Logging**: Detailed audit trail of all changes
- **Workflow Export**: Save and share data processing pipelines

## 🛠️ Technical Architecture

### **Frontend Stack**
- **React 18.3.1** - Modern React with hooks and concurrent features
- **TypeScript 5.5.3** - Type-safe development with advanced type inference
- **Vite 5.4.1** - Lightning-fast build tool and development server
- **TailwindCSS 3.4.11** - Utility-first CSS framework for rapid UI development

### **UI Components**
- **shadcn/ui** - High-quality, accessible component library
- **Radix UI** - Unstyled, accessible UI primitives
- **Lucide React** - Beautiful, customizable icons
- **Recharts** - Composable charting library built on D3

### **State Management & Forms**
- **React Hook Form** - Performant forms with minimal re-renders
- **Zod** - TypeScript-first schema validation
- **TanStack Query** - Powerful data synchronization for React

### **Development Tools**
- **ESLint** - Code quality and consistency enforcement
- **TypeScript ESLint** - TypeScript-specific linting rules
- **PostCSS** - CSS processing and optimization
- **Autoprefixer** - Automatic vendor prefix handling

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18.0.0 or higher
- **npm** 9.0.0 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/datacraft-studio.git
   cd datacraft-studio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

### Available Scripts

```bash
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm run build:dev    # Build in development mode
npm run preview      # Preview production build locally
npm run lint         # Run ESLint for code quality checks
```

## 📁 Project Structure

```
src/
├── components/              # React components
│   ├── ui/                 # Reusable UI components (shadcn/ui)
│   ├── AIAssistant.tsx     # Data analytics features
│   ├── CleaningTools.tsx   # Data cleaning utilities
│   ├── DataPreview.tsx     # Interactive data table
│   ├── DataValidation.tsx  # Data quality validation
│   ├── ExportSection.tsx   # Data export functionality
│   ├── FeatureEngineering.tsx # Feature creation tools
│   ├── LandingPage.tsx     # File upload interface
│   ├── MLStudio.tsx        # Machine learning interface
│   ├── StatsPanel.tsx      # Dataset statistics
│   ├── StepTracker.tsx     # Pipeline history tracking
│   └── Visualizations.tsx  # Chart components
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions and configurations
├── pages/                  # Page components
│   ├── Index.tsx          # Main application page
│   └── NotFound.tsx       # 404 error page
└── main.tsx               # Application entry point
```

## 🎨 Design System

The application follows a consistent design system built on:

- **Color Palette**: Dark theme with blue, purple, and cyan accents
- **Typography**: System fonts with clear hierarchy
- **Spacing**: 8px grid system for consistent layouts
- **Components**: Accessible, keyboard-navigable interface elements
- **Responsive Design**: Mobile-first approach with breakpoint optimization

## 🔧 Configuration

### **Vite Configuration**
- React SWC plugin for fast refresh
- Path aliases for clean imports
- Development server on port 8080

### **TypeScript Configuration**
- Strict type checking enabled
- Modern ES2022 target
- Path mapping for absolute imports

### **Tailwind Configuration**
- Custom color palette
- Animation utilities
- Typography plugin integration

## 📊 Performance Features

- **Code Splitting**: Automatic route-based code splitting
- **Tree Shaking**: Unused code elimination
- **Asset Optimization**: Image and font optimization
- **Lazy Loading**: Component-level lazy loading
- **Memoization**: React.memo and useMemo optimizations

## 🧪 Testing Strategy

The application is built with testability in mind:
- **Component Testing**: Isolated component testing with React Testing Library
- **Type Safety**: Comprehensive TypeScript coverage
- **Accessibility Testing**: ARIA compliance and keyboard navigation
- **Performance Testing**: Core Web Vitals monitoring

## 🚀 Deployment

### **Production Build**
```bash
npm run build
```

### **Deployment Options**
- **Vercel**: Zero-configuration deployment
- **Netlify**: Continuous deployment from Git
- **AWS S3 + CloudFront**: Scalable static hosting
- **Docker**: Containerized deployment

## 🎯 Use Cases

- **Data Scientists**: Quick data exploration and preprocessing
- **Business Analysts**: Self-service analytics and reporting
- **Students**: Learning data science concepts interactively
- **Researchers**: Rapid prototyping of data analysis workflows

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **shadcn/ui** for the excellent component library
- **Radix UI** for accessible primitives
- **Recharts** for powerful data visualization
- **TailwindCSS** for the utility-first CSS framework

---

**Built with ❤️ using modern web technologies**