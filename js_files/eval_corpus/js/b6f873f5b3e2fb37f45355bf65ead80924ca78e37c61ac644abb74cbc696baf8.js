
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000.0,-1.0446613057634125e+308,1000000000000.0,1000000000000.0,-0.5272200967984748,-5.0,0.0];
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    const v10 = a8 ^ Int32Array;
FuzzerInjectionPoint(4);
    const v11 = {};
FuzzerInjectionPoint(5);
    v11.b = Symbol;
FuzzerInjectionPoint(6);
    v11.d = v1;
FuzzerInjectionPoint(7);
    v11.c = -4242;
FuzzerInjectionPoint(8);
    const v12 = {};
FuzzerInjectionPoint(9);
    v12.b = Symbol;
FuzzerInjectionPoint(10);
    v12.d = v1;
FuzzerInjectionPoint(11);
    v12.c = a6;
FuzzerInjectionPoint(12);
    let v13 = Math.sign(v10);
FuzzerInjectionPoint(13);
    const v14 = { e: v12, d: a7 };
FuzzerInjectionPoint(14);
    v13--;
FuzzerInjectionPoint(15);
    return v13 * v10;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v17 = f5();
FuzzerInjectionPoint(18);
f5();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(20);
f5(v17, 256);
FuzzerInjectionPoint(21);