
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a2 ?? a2;
FuzzerInjectionPoint(3);
    try { a3(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v7 = Array(v4);
FuzzerInjectionPoint(5);
    class C8 {

    }
FuzzerInjectionPoint(7);
    const v9 = [-13,-9007199254740992,1296911926,-4294967296,2147483649,-6];
FuzzerInjectionPoint(8);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
        Number.parseInt(v9[v10]);
FuzzerInjectionPoint(10);
        function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(11);
            return v10;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v21 = new Proxy(C8, {});
FuzzerInjectionPoint(15);
    try { v7.findIndex(Array, v21); } catch (e) {}
FuzzerInjectionPoint(16);
    return v4;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0, f0, f0);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();