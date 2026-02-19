
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(1855);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v4[0] = v2;
FuzzerInjectionPoint(5);
    const v5 = v4[0];
FuzzerInjectionPoint(6);
    v5[818];
FuzzerInjectionPoint(7);
    Object.defineProperty(/ab\b\d\bcd/mvsgi, "slice", { writable: true, value: "valueOf" });
FuzzerInjectionPoint(8);
    const v9 = [-1.7976931348623157e+308,0.0,-4.0];
FuzzerInjectionPoint(9);
    const v10 = [];
FuzzerInjectionPoint(10);
    function f11(a12, a13) {
FuzzerInjectionPoint(11);
        a13.concat(v9);
FuzzerInjectionPoint(12);
        ({}).freeze(v10);
FuzzerInjectionPoint(13);
        return 1855;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    v5[0] = v5;
FuzzerInjectionPoint(16);
    return f3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f3());
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);