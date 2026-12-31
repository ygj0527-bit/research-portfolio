# Yeon Gijeong | 연기정
### Industrial & Management Engineering · Project Portfolio

명지대학교 산업경영공학 전공. 품질관리, 제조 데이터 분석, 운영 최적화와 실제 업무 문제를 해결하는 소프트웨어 프로젝트에 관심을 두고 학습하고 있습니다.

[GitHub 프로필](https://github.com/ygj0527-bit) · [포트폴리오 HTML](yeongijeong_bilab_portfolio.html)

## Selected Projects

| 프로젝트 | 문제 정의 · 구현 역량 | 공개 자료 |
|---|---|---|
| 모아 · 학생회 총무 ERP | 장부·예산·증빙, 다단계 승인, 역할별 통제, 월 마감, 동시 수정 충돌 방지 | 업무·개인정보 보호를 위해 비공개. 요청 시 별도 시연 가능 |
| Moyeobwa | 일정 조율, 다중 사용자 투표, 데이터 모델 및 API 설계 | [Repository](https://github.com/ygj0527-bit/schedule-matching) · [Live Demo](https://moyeobwa-day527.workspace-401435.chatgpt.site) |
| IssueKing Studio | 브라우저 기반 콘텐츠 제작 흐름 및 실적 CSV 분석 | [Repository](https://github.com/ygj0527-bit/ai-youtube-studio) |
| Research Portfolio | 학습·프로젝트 기록 구조화, 콘텐츠 탐색·편집·내보내기 | 이 저장소 |

## Manufacturing & Industrial Engineering Analysis (AI-assisted study)

| 연구 실습 | 재검정 결과 | 세부 자료 |
|---|---|---|
| SECOM · 제조 불량 위험 예측 | AP 0.0853, 상위 검사 Recall 35.29%; JSON/CSV 3개 완전 일치 | [Code & report](https://github.com/ygj0527-bit/secom-quality-prediction) |
| WM-811K · 웨이퍼 패턴 분류 | Accuracy 81.94%, Macro-F1 0.7955; 집계 지표 및 혼동행렬 재현 | [Code & report](https://github.com/ygj0527-bit/wm811k-wafer-defect-classification) |
| C-MAPSS · 잔여수명 예측 | RMSE 29.46, MAE 21.39; 기준 대비 RMSE 26.1% 감소 | [Code & report](https://github.com/ygj0527-bit/cmapss-rul-prediction) |
| JobShop · 생산 일정 최적화 | 3개 최적성 증명 재현, 24개 일정 독립 검증 | [Code & report](https://github.com/ygj0527-bit/jobshop-scheduling-optimization) |

2026-12-31 원자료를 다시 확보하고 고정 해시를 검증한 뒤 AI 지원 실행 환경에서 재학습·재현했다. 개인 독립 수행 및 검증·면접 설명은 별도 실습이며, 실제 기업 배포 성능 또는 새로운 학술 연구 결과로 주장하지 않는다. 제한 사항과 재현 불일치 사항은 각 저장소의 보고서에 명시했다.

## 관심 분야

- **품질·제조:** 품질관리, 불량 예측, 제조 센서 데이터 분석
- **운영·최적화:** 생산계획, 일정 조율, 프로세스 개선 및 의사결정
- **데이터·소프트웨어:** Python 기반 분석 학습, 웹 프로토타이핑, 데이터 시각화

이 표는 프로젝트에서 다루는 기술과 학습 방향을 정리한 것이며, 숙련도나 실무 경력에 대한 인증은 아니다.

## 포트폴리오 웹 구현

```mermaid
flowchart TD
  A[내장 JSON 데이터] --> B[콘텐츠 모델 및 정규화]
  B --> C[프로젝트 / 연구 / 기록 화면]
  C --> D[검색 및 해시 라우팅]
  E[편집 화면] --> B
  B --> F[localStorage]
  B --> G[HTML / 데이터 내보내기]
```

HTML/CSS/JavaScript로 구현한 단일 파일 기반 포트폴리오이다. 브라우저에서 프로젝트 목록과 기록을 탐색하고 콘텐츠를 로컬 편집할 수 있다. 예시 시각화는 모의 데이터와 실제 결과를 구분해야 한다.

## 실행 및 검증

```bash
python -m http.server 8000
# http://localhost:8000/yeongijeong_bilab_portfolio.html
node --test tests/*.mjs
```

**2026-12-31, Node.js 24.24.0: 3/3 테스트 통과.** HTML 구조, JavaScript 문법, 내장 JSON의 파싱 및 프로젝트 ID 고유성을 확인했다. 화면 편집·내보내기의 종단간 테스트는 별도 과제다.

## 개발 방식

문제 정의, 요구사항 정리, 설계 방향 수립, AI 도구를 활용한 코드 작성 및 반복 개선, 실행 결과 검증을 함께 수행하는 방식으로 프로젝트를 발전시키고 있다. 연구실 지원 기록은 소속 확정이나 연구 실적과 구별한다.
