
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v3 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
    function f4(a5, a6) {
FuzzerInjectionPoint(5);
        return f1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v3.toString = f4;
FuzzerInjectionPoint(8);
    v2[0];
FuzzerInjectionPoint(9);
    v2.pop();
FuzzerInjectionPoint(10);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(11);
        Int32Array.e = v2;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);