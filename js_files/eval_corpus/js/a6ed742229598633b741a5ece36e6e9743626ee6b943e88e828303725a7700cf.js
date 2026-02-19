
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    let v3 = -4294967295;
FuzzerInjectionPoint(5);
    [v0,v3] = v2;
FuzzerInjectionPoint(6);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v6 = new Int32Array();
FuzzerInjectionPoint(9);
    function f7(a8, a9) {
FuzzerInjectionPoint(10);
        return v6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return Int32Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);