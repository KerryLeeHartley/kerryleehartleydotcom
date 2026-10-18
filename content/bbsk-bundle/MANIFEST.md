# BBSK Sanity Upload Bundle - Manifest

Purpose: everything the website agent needs to load the course audio into Sanity, in clean names. 15 MP3s (lesson-01.mp3 to lesson-15.mp3) and 15 transcripts (transcript-01.md to transcript-15.md). These are the FINAL fixed versions. Total size about 36 MB.

Upload rule: create one Sanity "audioPart" document per row. Upload the MP3 as the audioFile asset. Paste the transcript file text into the transcript field. Set partNumber and chapter exactly as listed. Titles are the plain names to show visitors.

| partNumber | title | chapter | audioFile | transcriptFile |
|---|---|---|---|---|
| 1 | Start Here: The Whole Plan in 2 Minutes | Start Here and the Word List | lesson-01.mp3 | transcript-01.md |
| 2 | Words You Need to Know, Part 1 | Start Here and the Word List | lesson-02.mp3 | transcript-02.md |
| 3 | Words You Need to Know, Part 2 | Start Here and the Word List | lesson-03.mp3 | transcript-03.md |
| 4 | The Big Idea and the Word List, Part 1 | Start Here and the Word List | lesson-04.mp3 | transcript-04.md |
| 5 | The Big Idea and the Word List, Part 2 | Start Here and the Word List | lesson-05.mp3 | transcript-05.md |
| 6 | Where to Find Businesses for Sale, Part 1 | Where to Find Businesses for Sale | lesson-06.mp3 | transcript-06.md |
| 7 | Two Big Sites Up Close: BizBuySell and Acquire | Where to Find Businesses for Sale | lesson-07.mp3 | transcript-07.md |
| 8 | Two More Sites: Empire Flippers and Website Closers | Where to Find Businesses for Sale | lesson-08.mp3 | transcript-08.md |
| 9 | Smaller Sites, Atlanta Brokers, and How a Deal Closes | Where to Find Businesses for Sale | lesson-09.mp3 | transcript-09.md |
| 10 | What Businesses Sell For and the New Loan Rules | Money, Loans, and What Businesses Sell For | lesson-10.mp3 | transcript-10.md |
| 11 | Seller Financing and Warning Signs in a Listing | Money, Loans, and What Businesses Sell For | lesson-11.mp3 | transcript-11.md |
| 12 | The Best Types of Business for You, Part 1 | How to Check a Business Before You Buy | lesson-12.mp3 | transcript-12.md |
| 13 | The Best Types, Part 2, and Your Buy Box Line by Line | How to Check a Business Before You Buy | lesson-13.mp3 | transcript-13.md |
| 14 | How to Check a Business Before You Buy, Part 1 | How to Check a Business Before You Buy | lesson-14.mp3 | transcript-14.md |
| 15 | How to Check a Business, Part 2: Tracking Deals and What We Could Not Prove | How to Check a Business Before You Buy | lesson-15.mp3 | transcript-15.md |

Access paths:
- If the agent runs on Kerry's Muse machine, this folder is the source: ~/workspace/acquisition-notion-build/sanity-bundle/
- Sanity upload needs Kerry's Sanity project ID, dataset name, and a write token from his Sanity account. The token goes through secure entry only, never pasted in chat.
- The source originals stay at ~/workspace/ts-spaces/business-acquisition-thesis-and-buy-box/assets/ (audio) and ~/workspace/acquisition-notion-build/transcripts/ (transcripts). Never use any file with "originals" in its path.
