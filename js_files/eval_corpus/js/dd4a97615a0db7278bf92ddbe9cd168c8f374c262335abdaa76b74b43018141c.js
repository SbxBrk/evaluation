
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [-1.0,-1.0,5.0,8.727829641139746,3.0];
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
        new f0(-163530867, ..."type", f0, ...v2);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f4();
FuzzerInjectionPoint(12);
const v9 = v8();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(v9);
FuzzerInjectionPoint(14);
v9(f0, v2, v8, f0, v2);
FuzzerInjectionPoint(15);