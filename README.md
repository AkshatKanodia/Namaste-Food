# Namaste React

# Parcel

    - Dev Build
    - Local Server
    - HMR = Hot Module Replacement
    - using File Watching Algorithm - written in C++
    - Caching - Faster Builds
    - Image Optimazation
    - Minification of Files
    - Bundling of Files
    - Compress Files
    - Consistent Hashing
    - Code Splitting
    - Differential Bundling - support older browsers
    - Diagnostic
    - Error Handling
    - HTTPs
    - Tree Shaking - remove unused code
    - Different development and poduction build


# Two types of Export/Import

    - Default Export/Import
        
        - export default Component
        - import Component from "path"

    - Named Export/Import
        
        - export const Component
        - import {Component} from "path"


# Redux Toolkit

    - Install @reduxjs/toolkit and react-redux
    - Build our store
    - Connect our store to our App
    - Slice (cartSlice)
    - dispatch (action)
    - function (reducer)
    - Selector


# Type of testing (developer)

    - Unit testing
    - Integration testing
    - End to End testing - e2e testing


# Setting up Testing in our app

    - Install React Testing Library
    - install jest
    - Install Babel dependencies
    - Configure Babel
    - Configure Parcel config file to disable Babel transpilation
    - jest configuration - npx jest --init
    - Install @babel/preset-react - to make JSX work in test cases
    - include @babel/preset-react inside my babel config [runtime: "automatic"]
    - Install @testing-library/jest-dom