
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = `
FuzzerInjectionPoint(2);
    function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        const v13 = this.__lookupGetter__;
FuzzerInjectionPoint(5);
        try { v13(this); } catch (e) {}
FuzzerInjectionPoint(6);
        a12 ?? a12;
FuzzerInjectionPoint(7);
        try { this.hasOwnProperty(F7); } catch (e) {}
FuzzerInjectionPoint(8);
        try { a9.match(Float32Array); } catch (e) {}
FuzzerInjectionPoint(9);
        const v18 = a9.charCodeAt(a11);
FuzzerInjectionPoint(10);
        v18 - v18;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v20 = new F7(v6, F7, v6);
FuzzerInjectionPoint(13);
    try { v20.constructor(8, Uint8ClampedArray, Uint8ClampedArray, v20); } catch (e) {}
FuzzerInjectionPoint(14);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
`;
FuzzerInjectionPoint(16);
eval(v6);
FuzzerInjectionPoint(17);