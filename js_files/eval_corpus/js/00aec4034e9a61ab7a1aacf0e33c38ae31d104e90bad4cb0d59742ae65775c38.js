
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
    return a8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f12(a13, a14) {
FuzzerInjectionPoint(8);
    a13--;
FuzzerInjectionPoint(9);
    let v16 = a13 ?? a13;
FuzzerInjectionPoint(10);
    const v17 = v16++;
FuzzerInjectionPoint(11);
    a14 >>> a14;
FuzzerInjectionPoint(12);
    const v19 = {

        [a13]: a13,

        d: WeakSet,

        [WeakSet]: a14,

        e: Float32Array,

        c: v17,

        h: a14,

        f: f1,

        a: 48762,

    };
FuzzerInjectionPoint(22);
    try { (16185).acosh(v16); } catch (e) {}
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
try { f12(f7, -7839n); } catch (e) {}
FuzzerInjectionPoint(25);
const v24 = new Uint8Array(255);
FuzzerInjectionPoint(26);
v24.find(f12);