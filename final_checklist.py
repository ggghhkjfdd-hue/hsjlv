#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
قائمة الفحص النهائية - نظام إدارة روابط المشاهدة
Final Checklist - Stream Link Management System

يرجى تشغيل هذا الملف للتحقق من جميع المتطلبات
"""

import os
import json

class StreamLinkChecklist:
    def __init__(self):
        self.base_path = os.path.dirname(os.path.abspath(__file__))
        self.checks = []
        
    def check_file_exists(self, filename, description):
        """Check if a file exists"""
        path = os.path.join(self.base_path, filename)
        exists = os.path.exists(path)
        self.checks.append({
            'category': 'Files',
            'item': description,
            'status': 'PASS' if exists else 'FAIL',
            'details': f"File: {filename}"
        })
        return exists
    
    def check_code_pattern(self, filename, pattern, description):
        """Check if a code pattern exists in a file"""
        path = os.path.join(self.base_path, filename)
        if not os.path.exists(path):
            self.checks.append({
                'category': 'Code Patterns',
                'item': description,
                'status': 'FAIL',
                'details': f"File not found: {filename}"
            })
            return False
        
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()
            found = pattern in content
        
        self.checks.append({
            'category': 'Code Patterns',
            'item': description,
            'status': 'PASS' if found else 'FAIL',
            'details': f"Pattern in {filename}"
        })
        return found
    
    def run_all_checks(self):
        """Run all checks"""
        print("=" * 70)
        print("نظام إدارة روابط المشاهدة - قائمة الفحص النهائية")
        print("Stream Link Management System - Final Checklist")
        print("=" * 70)
        
        # Check 1: Files
        print("\n📁 فحص الملفات / Files Check...")
        self.check_file_exists('app.py', 'الملف الرئيسي للخادم')
        self.check_file_exists('templates/room.html', 'قالب غرفة المشاهدة')
        self.check_code_pattern('app.py', 'class StreamLink', 'نماذج قاعدة البيانات في app.py')
        self.check_file_exists('test_stream_links.py', 'ملف الاختبار')
        
        # Check 2: Database Models
        print("📊 فحص النماذج / Models Check...")
        self.check_code_pattern('app.py', 'class StreamLink', 'نموذج StreamLink')
        self.check_code_pattern('app.py', 'class LinkVote', 'نموذج LinkVote')
        self.check_code_pattern('app.py', 'votes = db.Column', 'حقل الأصوات')
        self.check_code_pattern('app.py', 'vote_type = db.Column', 'حقل نوع التصويت')
        
        # Check 3: Routes
        print("🛣️ فحص المسارات / Routes Check...")
        self.check_code_pattern('app.py', '/add-link', 'مسار إضافة رابط')
        self.check_code_pattern('app.py', '/vote-link/', 'مسار التصويت')
        self.check_code_pattern('app.py', '/report-link/', 'مسار الإبلاغ')
        self.check_code_pattern('app.py', '/set-main-link/', 'مسار تعيين الرابط الرئيسي')
        self.check_code_pattern('app.py', '/api/room/', 'مسار API للروابط')
        
        # Check 4: Socket.IO Events
        print("🔌 فحص أحداث Socket.IO / Socket.IO Events Check...")
        self.check_code_pattern('app.py', 'add_stream_link', 'حدث إضافة رابط')
        self.check_code_pattern('app.py', 'vote_link', 'حدث التصويت')
        self.check_code_pattern('app.py', 'new_stream_link', 'حدث الرابط الجديد')
        self.check_code_pattern('app.py', 'link_votes_updated', 'حدث تحديث الأصوات')
        self.check_code_pattern('app.py', 'main_link_changed', 'حدث تغيير الرابط الرئيسي')
        
        # Check 5: Frontend HTML
        print("🎨 فحص الواجهة / Frontend HTML Check...")
        self.check_code_pattern('templates/room.html', 'stream-links', 'قسم روابط المشاهدة')
        self.check_code_pattern('templates/room.html', 'add-link-form', 'نموذج إضافة رابط')
        self.check_code_pattern('templates/room.html', 'links-list', 'قائمة الروابط')
        self.check_code_pattern('templates/room.html', 'vote-btn', 'زر التصويت')
        self.check_code_pattern('templates/room.html', 'report-btn', 'زر الإبلاغ')
        self.check_code_pattern('templates/room.html', 'set-main-btn', 'زر تعيين الرابط الرئيسي')
        
        # Check 6: JavaScript Functions
        print("⚙️ فحص الدوال / JavaScript Functions Check...")
        self.check_code_pattern('templates/room.html', 'function voteLink', 'دالة التصويت')
        self.check_code_pattern('templates/room.html', 'function reportLink', 'دالة الإبلاغ')
        self.check_code_pattern('templates/room.html', 'function setMainLink', 'دالة تعيين الرابط الرئيسي')
        self.check_code_pattern('templates/room.html', 'function loadStreamLinks', 'دالة تحميل الروابط')
        self.check_code_pattern('templates/room.html', 'function renderLinks', 'دالة عرض الروابط')
        
        # Check 7: CSS Styling
        print("🎨 فحص التصميم / CSS Styling Check...")
        self.check_code_pattern('templates/room.html', '.report-btn', 'أسلوب زر الإبلاغ')
        self.check_code_pattern('templates/room.html', '.set-main-btn', 'أسلوب زر الرابط الرئيسي')
        self.check_code_pattern('templates/room.html', '.main-link-badge', 'أسلوب شارة الرابط الرئيسي')
        self.check_code_pattern('templates/room.html', '.link-item', 'أسلوب عنصر الرابط')
        
        # Check 8: Validation
        print("✅ فحص التحقق / Validation Check...")
        self.check_code_pattern('app.py', 'is_valid_stream_url', 'دالة التحقق من الروابط')
        self.check_code_pattern('app.py', 'allowed_domains', 'أنماط الروابط المدعومة')
        
        # Check 9: Security
        print("🔒 فحص الأمان / Security Check...")
        self.check_code_pattern('app.py', 'session[', 'التحقق من الجلسة')
        self.check_code_pattern('app.py', 'is_host', 'التحقق من صلاحيات المضيف')
        self.check_code_pattern('app.py', 'UniqueConstraint', 'قيود الفرادة')
        
        # Print Results
        self.print_results()
    
    def print_results(self):
        """Print the results"""
        print("\n" + "=" * 70)
        print("نتائج الفحص / Test Results")
        print("=" * 70)
        
        categories = {}
        for check in self.checks:
            cat = check['category']
            if cat not in categories:
                categories[cat] = {'pass': 0, 'fail': 0, 'items': []}
            
            if check['status'] == 'PASS':
                categories[cat]['pass'] += 1
            else:
                categories[cat]['fail'] += 1
            categories[cat]['items'].append(check)
        
        # Print by category
        total_pass = 0
        total_fail = 0
        
        for category, data in categories.items():
            print(f"\n{category}:")
            print("-" * 70)
            for item in data['items']:
                status_icon = "✓" if item['status'] == 'PASS' else "✗"
                print(f"  {status_icon} {item['item']:<40} [{item['status']}]")
            print(f"  النتيجة: {data['pass']}/{data['pass'] + data['fail']} نجح")
            total_pass += data['pass']
            total_fail += data['fail']
        
        # Summary
        print("\n" + "=" * 70)
        print("ملخص النتائج / Summary:")
        print("=" * 70)
        total = total_pass + total_fail
        percentage = (total_pass / total * 100) if total > 0 else 0
        
        print(f"إجمالي الفحوصات: {total}")
        print(f"نجح: {total_pass} ✓")
        print(f"فشل: {total_fail} ✗")
        print(f"النسبة المئوية: {percentage:.1f}%")
        
        if total_fail == 0:
            print("\n🎉 الحمد لله! جميع الفحوصات نجحت!")
            print("🚀 النظام جاهز للاستخدام الفوري!")
        else:
            print(f"\n⚠️ هناك {total_fail} فحوصات فشلت، يرجى المراجعة")
        
        print("=" * 70)

if __name__ == '__main__':
    checker = StreamLinkChecklist()
    checker.run_all_checks()
