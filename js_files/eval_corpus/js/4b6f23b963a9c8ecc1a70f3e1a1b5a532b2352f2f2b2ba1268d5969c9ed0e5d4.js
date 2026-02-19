
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = this?.constructor;
FuzzerInjectionPoint(4);
    try { new v6(a5); } catch (e) {}
FuzzerInjectionPoint(5);
    this.b = a5;
FuzzerInjectionPoint(6);
    this.a = a5;
FuzzerInjectionPoint(7);
    this.e = -4294967297n;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = new F3(F3);
FuzzerInjectionPoint(10);
try { v8.b(-4294967297n); } catch (e) {}
FuzzerInjectionPoint(11);
const v10 = new F3(-429249160n);
FuzzerInjectionPoint(12);
const v11 = new F3(-429249160n);
FuzzerInjectionPoint(13);
function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(14);
    const v17 = a14?.b;
FuzzerInjectionPoint(15);
    try { new v17(a14); } catch (e) {}
FuzzerInjectionPoint(16);
    const v28 = {

        [v8](a20, a21, a22) {
FuzzerInjectionPoint(18);
            try { a22(this, v11, a16, -4294967297n); } catch (e) {}
FuzzerInjectionPoint(19);
            const v24 = %WasmStruct();
FuzzerInjectionPoint(20);
            super.h;
FuzzerInjectionPoint(21);
            try {
FuzzerInjectionPoint(22);
                new F3(v8);
FuzzerInjectionPoint(23);
            } catch(e27) {
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            return a22;
FuzzerInjectionPoint(26);
        },

    };
FuzzerInjectionPoint(28);
    return v28;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v29 = f12(7n, v8, v10, -429249160n);
FuzzerInjectionPoint(31);
v29.c = v29;
FuzzerInjectionPoint(32);
const v30 = f12(7n, v8, v11, -4294967297n);
FuzzerInjectionPoint(33);
v30.c = v30;
FuzzerInjectionPoint(34);
f12(-429249160n, v11, v11, -429249160n);
FuzzerInjectionPoint(35);
3975 >>> 3975;
FuzzerInjectionPoint(36);
const v35 = new Int32Array();
FuzzerInjectionPoint(37);
try { v35.map(v35); } catch (e) {}
FuzzerInjectionPoint(38);
v35[Int32Array] >>>= 3975;