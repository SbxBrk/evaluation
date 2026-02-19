
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    a3[5] = a3;
FuzzerInjectionPoint(3);
    let v6;
FuzzerInjectionPoint(4);
    try { v6 = Array.isArray(Array); } catch (e) {}
FuzzerInjectionPoint(5);
    v6 && v6;
FuzzerInjectionPoint(6);
    const v8 = Array();
FuzzerInjectionPoint(7);
    const v9 = { __proto__: v8 };
FuzzerInjectionPoint(8);
    return -1n;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
WeakSet[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(11);
function f12(a13, a14) {
FuzzerInjectionPoint(12);
    a13 >> a13;
FuzzerInjectionPoint(13);
    a14 >>> a14;
FuzzerInjectionPoint(14);
    const v17 = a14 + a14;
FuzzerInjectionPoint(15);
    v17 << v17;
FuzzerInjectionPoint(16);
    const v19 = { [WeakSet]: a14 };
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v22 = new Uint8Array(255);
FuzzerInjectionPoint(19);
v22.find(f12);
FuzzerInjectionPoint(20);