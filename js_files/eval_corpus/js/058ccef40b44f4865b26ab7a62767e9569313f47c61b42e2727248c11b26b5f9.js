
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
C3.length;
FuzzerInjectionPoint(4);
const v5 = new C3();
FuzzerInjectionPoint(5);
const v6 = v5?.constructor;
FuzzerInjectionPoint(6);
try { new v6(); } catch (e) {}
FuzzerInjectionPoint(7);
const v11 = new C3();
FuzzerInjectionPoint(8);
class C12 {

    static [-2];

    get a() {
FuzzerInjectionPoint(11);
        return this;
FuzzerInjectionPoint(12);
    }

    static #h;

}
FuzzerInjectionPoint(15);
new C12();
FuzzerInjectionPoint(16);
const v15 = new C12();
FuzzerInjectionPoint(17);
const v16 = new C12();
FuzzerInjectionPoint(18);
function f17(a18, a19, a20) {
FuzzerInjectionPoint(19);
    0 < 10;
FuzzerInjectionPoint(20);
    const v24 = { [a20]: a19 };
FuzzerInjectionPoint(21);
    try { v24.m("1073741824", v24); } catch (e) {}
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f17.e = f17;
FuzzerInjectionPoint(24);
f17(C3, v15, C3);
FuzzerInjectionPoint(25);
f17(v11, C3, C3);
FuzzerInjectionPoint(26);
f17("1073741824", v16, v11);
FuzzerInjectionPoint(27);
function f31() {
FuzzerInjectionPoint(28);
    for (let v32 = 0; v32 < 5; v32++) {
FuzzerInjectionPoint(29);
        Float64Array.b = Uint32Array;
FuzzerInjectionPoint(30);
        function F34(a36) {
FuzzerInjectionPoint(31);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        const v39 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(34);
        const v40 = new Float32Array(F34, ...v39);
FuzzerInjectionPoint(35);
        v40[0] = v40;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f31();
FuzzerInjectionPoint(39);
f31();
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(41);
f31();