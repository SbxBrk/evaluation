
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(3);
    const v7 = new Int16Array("f", a3);
FuzzerInjectionPoint(4);
    let v8 = /a\S/dvy;
FuzzerInjectionPoint(5);
    ({"length":v8,...v5} = v7);
FuzzerInjectionPoint(6);
    const v10 = new SharedArrayBuffer(a4);
FuzzerInjectionPoint(7);
    const v12 = new DataView(v10);
FuzzerInjectionPoint(8);
    try { v12.setBigUint64("f", v8); } catch (e) {}
FuzzerInjectionPoint(9);
    return "f";
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1("f", "f", f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);