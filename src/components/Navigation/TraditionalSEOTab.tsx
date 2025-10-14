import React from 'react';
import { motion } from 'framer-motion';
import { UrlAnalyzer } from '../Dashboard/UrlAnalyzer';
import { HealthScore } from '../Dashboard/HealthScore';
import { CategoryScores } from '../Dashboard/CategoryScores';
import { CollapsibleIssueBreakdown } from '../Analysis/CollapsibleIssueBreakdown';
import { AISuggestionModal } from '../Analysis/AISuggestionModal';
import { ExportPanel } from '../Analysis/ExportPanel';
import { IssueDistributionChart } from '../Charts/IssueDistributionChart';
import { TrafficSourceChart } from '../Charts/TrafficSourceChart';
import { DevicePreview } from '../Preview/DevicePreview';
import { DetailedSuggestions } from '../Analysis/DetailedSuggestions';
import { SEOInsightReport } from '../Analysis/SEOInsightReport';
import { CircularScoreDisplay } from '../Dashboard/CircularScoreDisplay';
import { SimulatedTrafficDashboard } from '../Dashboard/SimulatedTrafficDashboard';
import { LighthouseStatus } from '../Analysis/LighthouseStatus';
import { SEOAnalysis, SEOIssue, AISuggestion } from '../../types';

interface TraditionalSEOTabProps {
  analysis: SEOAnalysis | null;
  loading: boolean;
  selectedIssue: SEOIssue | null;
  appliedFixes: AISuggestion[];
  onAnalyze: (url: string, forceReAnalyze?: boolean) => void;
  onSelectIssue: (issue: SEOIssue | null) => void;
  onApplyFix: (fix: AISuggestion) => void;
}

export function TraditionalSEOTab({
  analysis,
  loading,
  selectedIssue,
  appliedFixes,
  onAnalyze,
  onSelectIssue,
  onApplyFix
}: TraditionalSEOTabProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* URL Analyzer */}
      <UrlAnalyzer onAnalyze={onAnalyze} loading={loading} currentUrl={analysis?.url} />

      {/* Loading State */}
      {loading && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-6"></div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Analyzing Your Website</h2>
            <p className="text-gray-600">
              Performing comprehensive SEO audit with AI-powered insights...
            </p>
            <div className="mt-6 bg-gray-100 rounded-lg p-4">
              <div className="text-sm text-gray-600 space-y-2">
                <div>🌐 Launching headless browser...</div>
                <div>🤖 Checking robots.txt permissions...</div>
                <div>🔍 Crawling website pages...</div>
                <div>📊 Extracting real website data...</div>
                <div>💡 Analyzing SEO issues...</div>
                <div>⚡ Generating specific code fixes...</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Analysis Results */}
      {analysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Lighthouse Status */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Lighthouse Analysis Status</h2>
            <LighthouseStatus />
          </div>

          {/* Main Analysis Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <HealthScore score={analysis.healthScore} />
              <CategoryScores scores={analysis.categoryScores} />
              <CollapsibleIssueBreakdown issues={analysis.issues} onSelectIssue={onSelectIssue} />
              <DetailedSuggestions suggestions={analysis.detailedSuggestions} />
              <SEOInsightReport report={analysis.insightReport} />
            </div>
            <div className="lg:col-span-1 space-y-8">
              <ExportPanel analysis={analysis} />
              <DevicePreview url={analysis.url} />
              <IssueDistributionChart issues={analysis.issues} />
              <SimulatedTrafficDashboard />
              <TrafficSourceChart />
            </div>
          </div>
        </motion.div>
      )}

      {/* AI Suggestion Modal */}
      {selectedIssue && (
        <AISuggestionModal
          issue={selectedIssue}
          onClose={() => onSelectIssue(null)}
          onApplyFix={onApplyFix}
        />
      )}
    </motion.div>
  );
}
