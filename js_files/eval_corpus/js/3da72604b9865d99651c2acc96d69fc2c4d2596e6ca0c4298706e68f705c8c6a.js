
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-128,-2099585465];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const t2 = [512,9];
FuzzerInjectionPoint(4);
    t2[1] = v0;
FuzzerInjectionPoint(5);
    Math.round(Math);
FuzzerInjectionPoint(6);
    return Math;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
[124966661,-4096,24579,-1043604784,-57341];
FuzzerInjectionPoint(13);
[61477];
FuzzerInjectionPoint(14);
const v14 = new Date();
FuzzerInjectionPoint(15);
v14.toLocaleTimeString(512);
FuzzerInjectionPoint(16);