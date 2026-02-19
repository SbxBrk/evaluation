
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v2 - v2;
FuzzerInjectionPoint(5);
        ArrayBuffer.length;
FuzzerInjectionPoint(6);
        try { Int32Array(v1, v1, v3); } catch (e) {}
FuzzerInjectionPoint(7);
        const v8 = new Int32Array();
FuzzerInjectionPoint(8);
        let v9;
FuzzerInjectionPoint(9);
        try { v9 = v8.map(); } catch (e) {}
FuzzerInjectionPoint(10);
        v9 ?? v9;
FuzzerInjectionPoint(11);
        [536870887,6];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);