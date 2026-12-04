# University Setup Guide

## Overview
The website now dynamically loads universities from Firebase instead of using hardcoded lists. This allows you to add, remove, or modify universities without changing any code.

## Firebase Collection Setup

### 1. Create the Collection
In your Firebase Console, create a new collection called `web_universities`.

### 2. Add University Documents
Each university should be a document with the following structure:

```json
{
  "value": "university-of-ghana",
  "name": "University of Ghana",
  "domain": "ug.edu.gh",
  "isActive": true
}
```

### 3. Required Fields
- **value**: Unique identifier (used in forms and database)
- **name**: Display name (shown to users)
- **domain**: Email domain (for email placeholders)
- **isActive**: Boolean (true = shown, false = hidden)

### 4. Example Universities
Here are some example documents to add:

```json
// Document 1
{
  "value": "university-of-ghana",
  "name": "University of Ghana",
  "domain": "ug.edu.gh",
  "isActive": true
}

// Document 2
{
  "value": "knust",
  "name": "Kwame Nkrumah University of Science and Technology",
  "domain": "knust.edu.gh",
  "isActive": true
}

// Document 3
{
  "value": "ashesi-university",
  "name": "Ashesi University",
  "domain": "ashesi.edu.gh",
  "isActive": true
}

// Document 4
{
  "value": "other",
  "name": "Other",
  "domain": "",
  "isActive": true
}
```

## How It Works

### 1. Dynamic Loading
- Universities are loaded from Firebase when pages load
- Forms show "Loading universities..." initially
- Fallback to hardcoded list if Firebase fails

### 2. Real-time Updates
- Changes in Firebase are reflected immediately
- No code changes needed to add/remove universities
- Universities marked as `isActive: false` are hidden

### 3. Email Placeholders
- Email input placeholders update based on selected university
- Uses the `domain` field from Firebase
- Fallback to generic placeholder if domain not found

## Benefits

✅ **No Code Changes**: Add universities without touching code  
✅ **Real-time Updates**: Changes reflect immediately  
✅ **Centralized Management**: All universities in one place  
✅ **Easy Maintenance**: Simple Firebase interface  
✅ **Fallback Support**: Works even if Firebase is down  

## Testing

1. Add a new university to Firebase
2. Refresh any signup/profile page
3. The new university should appear in the dropdown
4. Select it and check the email placeholder updates

## Troubleshooting

### Universities Not Loading
- Check Firebase console for `web_universities` collection
- Verify documents have required fields
- Check browser console for errors

### Email Placeholders Not Updating
- Ensure `domain` field is set in Firebase
- Check browser console for JavaScript errors

### Fallback to Hardcoded List
- This happens if Firebase is unreachable
- Universities will still work, just not dynamic
- Check network connection and Firebase status

