
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = %WasmArray();
FuzzerInjectionPoint(3);
    const v4 = Reflect.construct;
FuzzerInjectionPoint(4);
    eval(v2);
FuzzerInjectionPoint(5);
    let v7;
FuzzerInjectionPoint(6);
    try { v7 = v4(); } catch (e) {}
FuzzerInjectionPoint(7);
    v7 ?? v7;
FuzzerInjectionPoint(8);
    const v9 = Reflect.getPrototypeOf(v2);
FuzzerInjectionPoint(9);
    v9 ?? v9;
FuzzerInjectionPoint(10);
    const v11 = {};
FuzzerInjectionPoint(11);
    class C12 {

    }
FuzzerInjectionPoint(13);
    class C13 extends C12 {

    }
FuzzerInjectionPoint(15);
    const v14 = new C13();
FuzzerInjectionPoint(16);
    function F15() {
FuzzerInjectionPoint(17);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v17 = new F15();
FuzzerInjectionPoint(20);
    let v18 = 0;
FuzzerInjectionPoint(21);
    for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(22);
        v17 || v14;
FuzzerInjectionPoint(23);
        v18++;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return v9;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0(f0(f0));
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(29);
f0();