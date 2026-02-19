
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4(a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v8 = this?.constructor;
FuzzerInjectionPoint(4);
    try { new v8(9, a6); } catch (e) {}
FuzzerInjectionPoint(5);
    a6.length;
FuzzerInjectionPoint(6);
    this.e = a6;
FuzzerInjectionPoint(7);
    this.g = a7;
FuzzerInjectionPoint(8);
}

try { new F4(F4, -3); } catch (e) {}
FuzzerInjectionPoint(10);
const v12 = new F4(F4, 9);
FuzzerInjectionPoint(11);
const v13 = new F4(v12, -3);
FuzzerInjectionPoint(12);
const v14 = new F4(v12, 9);
FuzzerInjectionPoint(13);
v14.length;
FuzzerInjectionPoint(14);
const v16 = [v14,2028408250,v13,v14,2028408250];
FuzzerInjectionPoint(15);
[F4,F4,2028408250];
FuzzerInjectionPoint(16);
[F4,v13,v13];

function f19(a20, a21) {
FuzzerInjectionPoint(18);
    const v23 = new ArrayBuffer();
FuzzerInjectionPoint(19);
    const v25 = new DataView(v23);
FuzzerInjectionPoint(20);
    try { v25.setBigInt64(v16, DataView); } catch (e) {}
FuzzerInjectionPoint(21);
    let v27;
FuzzerInjectionPoint(22);
    try { v27 = v25.getUint8(); } catch (e) {}
FuzzerInjectionPoint(23);
    v27 ?? v27;
FuzzerInjectionPoint(24);
    return ArrayBuffer;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v29 = f19(f19, f19);
FuzzerInjectionPoint(27);
v29.d = v29;
FuzzerInjectionPoint(28);
class C30 {

    constructor(a32, a33) {
FuzzerInjectionPoint(30);
        const v34 = f19(a32, a33);
FuzzerInjectionPoint(31);
        %OptimizeFunctionOnNextCall(f19);
FuzzerInjectionPoint(32);
        f19(v29, v34);
FuzzerInjectionPoint(33);
    }

}
FuzzerInjectionPoint(35);
const v36 = new C30(f19, v29);

try { v36.constructor(f19, 2028408250); } catch (e) {}
FuzzerInjectionPoint(37);
const v38 = new C30(v36, v36);
FuzzerInjectionPoint(38);
const v39 = v38?.constructor;
FuzzerInjectionPoint(39);
try { new v39(9, f19); } catch (e) {}