
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-37368,5,256,512,-9,653797445,34059];
FuzzerInjectionPoint(2);
const v1 = [33764,-33324,997238963,4096,-2134532272,9007199254740992,11];
FuzzerInjectionPoint(3);
v1.splice(v1);
FuzzerInjectionPoint(4);
const v3 = [9007199254740991,6000,536870889,-431138643];
FuzzerInjectionPoint(5);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    a8[3] = a8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F4(v0, v3, v1);
FuzzerInjectionPoint(10);
const v10 = [-2147483649,255,14,8,-1,-7,5,-1073741824,1073741824,-35083];
FuzzerInjectionPoint(11);
function f11() {
FuzzerInjectionPoint(12);
    const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(13);
    const v13 = v12 / v12;
FuzzerInjectionPoint(14);
    const v14 = delete v10[10];
FuzzerInjectionPoint(15);
    let v15 = 268435440;
FuzzerInjectionPoint(16);
    v15++;
FuzzerInjectionPoint(17);
    v14 / v15;
FuzzerInjectionPoint(18);
    v13 * v15;
FuzzerInjectionPoint(19);
    return f11;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f11();
FuzzerInjectionPoint(22);
f11();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(24);
f11();
FuzzerInjectionPoint(25);