
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = a3 ?? a3;
FuzzerInjectionPoint(4);
    v5 ?? v5;
FuzzerInjectionPoint(5);
    const v7 = a4 ?? a4;
FuzzerInjectionPoint(6);
    v7 ?? v7;
FuzzerInjectionPoint(7);
    const v9 = a4 ?? a4;
FuzzerInjectionPoint(8);
    v9 ?? v9;
FuzzerInjectionPoint(9);
    const v11 = v9 ?? v9;
FuzzerInjectionPoint(10);
    v11 ?? v11;
FuzzerInjectionPoint(11);
    const v14 = new ArrayBuffer(v5);
FuzzerInjectionPoint(12);
    v14.d = v14;
FuzzerInjectionPoint(13);
    const v15 = v14?.constructor;
FuzzerInjectionPoint(14);
    v15.e = v15;
FuzzerInjectionPoint(15);
    try { new v15(v0); } catch (e) {}
FuzzerInjectionPoint(16);
    const v18 = new DataView(v14);
FuzzerInjectionPoint(17);
    const v19 = v18?.getUint8;
FuzzerInjectionPoint(18);
    try { v19(v5); } catch (e) {}
FuzzerInjectionPoint(19);
    let v21;
FuzzerInjectionPoint(20);
    try { v21 = v19(-9007199254740990n); } catch (e) {}
FuzzerInjectionPoint(21);
    v21 ?? v21;
FuzzerInjectionPoint(22);
    let v23;
FuzzerInjectionPoint(23);
    try { v23 = v18.setBigInt64(a3); } catch (e) {}
FuzzerInjectionPoint(24);
    v23 ?? v23;
FuzzerInjectionPoint(25);
    v23 ?? v23;
FuzzerInjectionPoint(26);
    const v26 = v23 ?? v23;
FuzzerInjectionPoint(27);
    v26 ?? v26;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f2();
FuzzerInjectionPoint(30);
const v29 = f2();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(32);
f2(v29, v0);
FuzzerInjectionPoint(33);