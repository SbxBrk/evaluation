
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [90.38772463432883,-3.0,5.968903574409827];

let v1;
FuzzerInjectionPoint(3);
try { v1 = v0.map(); } catch (e) {}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v4 = ([4,-61572,9,1957989437,1073741824,128,-2])?.filter;
FuzzerInjectionPoint(6);
    try { v4(v1); } catch (e) {}
FuzzerInjectionPoint(7);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
        v6 - v6;
FuzzerInjectionPoint(9);
        const v8 = v6 != v6;

        v8 && v8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}

f2();

f2();

%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();