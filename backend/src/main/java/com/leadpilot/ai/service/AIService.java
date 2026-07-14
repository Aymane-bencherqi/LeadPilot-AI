package com.leadpilot.ai.service;

import com.leadpilot.ai.dto.LeadAnalysisDTO;
import com.leadpilot.ai.dto.LeadDTO;

public interface AIService {
    LeadAnalysisDTO analyzeLead(LeadDTO lead);
}
