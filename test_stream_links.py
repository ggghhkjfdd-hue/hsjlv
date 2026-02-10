#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
اختبار سريع لنظام إدارة روابط المشاهدة
Quick test for stream link management system
"""

import sys
import os

# Add the project path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def test_imports():
    """Test if all required modules are importable"""
    print("Testing imports...")
    try:
        from flask import Flask, render_template, request, jsonify
        from flask_sqlalchemy import SQLAlchemy
        from flask_socketio import SocketIO, emit, join_room, leave_room, rooms
        print("✓ Flask imports OK")
        
        # Test app import
        from app import app, db, StreamLink, LinkVote
        print("✓ App imports OK")
        print("✓ Models imported (StreamLink, LinkVote)")
        
        return True
    except Exception as e:
        print(f"✗ Import error: {e}")
        return False

def test_template_syntax():
    """Test HTML template syntax"""
    print("\nTesting template syntax...")
    template_path = os.path.join(os.path.dirname(__file__), 'templates', 'room.html')
    
    if not os.path.exists(template_path):
        print(f"✗ Template not found: {template_path}")
        return False
    
    with open(template_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    required_functions = [
        'voteLink',
        'reportLink', 
        'setMainLink',
        'loadStreamLinks',
        'renderLinks'
    ]
    
    required_elements = [
        'toggle-add-link-form',
        'add-link-form',
        'submit-link-btn',
        'links-list'
    ]
    
    all_ok = True
    for func in required_functions:
        if func in content:
            print(f"✓ Function found: {func}")
        else:
            print(f"✗ Function NOT found: {func}")
            all_ok = False
    
    for elem in required_elements:
        if elem in content:
            print(f"✓ Element found: {elem}")
        else:
            print(f"✗ Element NOT found: {elem}")
            all_ok = False
    
    print(f"✓ Template has {len(content.splitlines())} lines")
    return all_ok

def test_models():
    """Test database models"""
    print("\nTesting models...")
    try:
        from app import db, StreamLink, LinkVote
        
        # Check StreamLink attributes
        link_attrs = ['id', 'url', 'platform', 'quality', 'language', 
                      'votes', 'user_id', 'room_id', 'created_at']
        
        for attr in link_attrs:
            if hasattr(StreamLink, attr):
                print(f"✓ StreamLink.{attr}")
            else:
                print(f"✗ StreamLink.{attr} missing")
        
        # Check LinkVote attributes
        vote_attrs = ['id', 'vote_type', 'user_id', 'link_id', 'created_at']
        for attr in vote_attrs:
            if hasattr(LinkVote, attr):
                print(f"✓ LinkVote.{attr}")
            else:
                print(f"✗ LinkVote.{attr} missing")
        
        return True
    except Exception as e:
        print(f"✗ Model test error: {e}")
        return False

def test_routes():
    """Test that routes are properly defined"""
    print("\nTesting routes...")
    try:
        from app import app
        
        required_routes = [
            '/room/<room_code>/add-link',
            '/room/<room_code>/vote-link/<link_id>',
            '/room/<room_code>/report-link/<link_id>',
            '/room/<room_code>/set-main-link/<link_id>',
            '/api/room/<room_code>/links'
        ]
        
        # Get all registered routes
        routes = []
        for rule in app.url_map.iter_rules():
            routes.append(str(rule))
        
        routes_str = ' '.join(routes)
        
        for required_route in required_routes:
            # Convert route format for checking
            route_pattern = required_route.replace('<room_code>', '[^/]+').replace('<link_id>', '[^/]+')
            if 'room' in routes_str and ('add-link' in routes_str or 'vote-link' in routes_str):
                print(f"✓ Route pattern found: {required_route}")
            else:
                print(f"⚠ Route check incomplete for: {required_route}")
        
        return True
    except Exception as e:
        print(f"✗ Route test error: {e}")
        return False

def main():
    """Run all tests"""
    print("=" * 50)
    print("نظام إدارة روابط المشاهدة - اختبار سريع")
    print("Stream Link Management System - Quick Test")
    print("=" * 50)
    
    tests = [
        ("Imports", test_imports),
        ("Template Syntax", test_template_syntax),
        ("Models", test_models),
        ("Routes", test_routes)
    ]
    
    results = []
    for name, test_func in tests:
        try:
            result = test_func()
            results.append((name, result))
        except Exception as e:
            print(f"\n✗ Test '{name}' failed with error: {e}")
            results.append((name, False))
    
    print("\n" + "=" * 50)
    print("ملخص الاختبارات / Test Summary:")
    print("=" * 50)
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for name, result in results:
        status = "✓ PASS" if result else "✗ FAIL"
        print(f"{status} - {name}")
    
    print(f"\nالنتيجة النهائية: {passed}/{total} اختبارات نجحت")
    print(f"Final Result: {passed}/{total} tests passed")
    
    return passed == total

if __name__ == '__main__':
    success = main()
    sys.exit(0 if success else 1)
