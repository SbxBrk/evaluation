
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = a2.constructor;
FuzzerInjectionPoint(3);
    const v6 = new t1();
FuzzerInjectionPoint(4);
    v6.toString();
FuzzerInjectionPoint(5);
    const v9 = eval();
FuzzerInjectionPoint(6);
    v9 ?? v9;
FuzzerInjectionPoint(7);
    let v11 = -4294967296;
FuzzerInjectionPoint(8);
    v11--;
FuzzerInjectionPoint(9);
    `source${v11}isExtensible${eval}number`;
FuzzerInjectionPoint(10);
    const v14 = eval();
FuzzerInjectionPoint(11);
    v14 ?? v14;
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(f1);
FuzzerInjectionPoint(15);
const v17 = f1(581);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(17);
v17(581);
FuzzerInjectionPoint(18);