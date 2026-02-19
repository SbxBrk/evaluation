
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-614903187,2048348254,-6,-1,4294967297,-1043398899];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(4);
    let v7 = 268435456;
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        v7 &= !((v6 * v1) & -1000000000000.0);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(v1, -1000000000000.0, -1000000000000.0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2());
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);