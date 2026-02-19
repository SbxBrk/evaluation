
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = 1541749263;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function F3(a5, a6) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    this.e = this;
FuzzerInjectionPoint(8);
    this.e = a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Symbol.iterator;
FuzzerInjectionPoint(11);
const v9 = {};
FuzzerInjectionPoint(12);
F3[3744934660] = F0;
FuzzerInjectionPoint(13);
new F3();
FuzzerInjectionPoint(14);
const v11 = %WasmArray();
FuzzerInjectionPoint(15);
function f12() {
FuzzerInjectionPoint(16);
    const v14 = new ArrayBuffer(ArrayBuffer);
FuzzerInjectionPoint(17);
    const v16 = new DataView(v14);
FuzzerInjectionPoint(18);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(19);
        try {
FuzzerInjectionPoint(20);
            v16.setInt8();
FuzzerInjectionPoint(21);
        } catch(e23) {
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        const v25 = ({ value: v16 }).value;
FuzzerInjectionPoint(24);
        let v26;
FuzzerInjectionPoint(25);
        try { v26 = v25.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(26);
        return v26;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f17();
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f12();
FuzzerInjectionPoint(31);
f12();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(33);
f12();
FuzzerInjectionPoint(34);