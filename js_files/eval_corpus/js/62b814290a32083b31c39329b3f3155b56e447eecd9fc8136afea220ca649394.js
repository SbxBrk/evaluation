
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
C3.bind(679.8711577462607);
FuzzerInjectionPoint(4);
C3.constructor;
FuzzerInjectionPoint(5);
new C3();
FuzzerInjectionPoint(6);
const v7 = new C3();
FuzzerInjectionPoint(7);
const v8 = v7.__lookupGetter__;
FuzzerInjectionPoint(8);
try { v8(-5.0); } catch (e) {}
FuzzerInjectionPoint(9);
let v10 = 2;

v10--;
FuzzerInjectionPoint(11);
Uint16Array[1];
FuzzerInjectionPoint(12);
new BigUint64Array(6);
FuzzerInjectionPoint(13);
function f18() {
FuzzerInjectionPoint(14);
    -163530867 != -163530867;
FuzzerInjectionPoint(15);
    function f22(a23) {
FuzzerInjectionPoint(16);
        const v24 = { a: -163530867 };
FuzzerInjectionPoint(17);
        v24.a = v24;
FuzzerInjectionPoint(18);
        const v25 = [536870912,4];
FuzzerInjectionPoint(19);
        const v28 = v25 >> 45324;
FuzzerInjectionPoint(20);
        v28 - v28;
FuzzerInjectionPoint(21);
        const v30 = Math.log2(v28);
FuzzerInjectionPoint(22);
        v30 >>> v30;
FuzzerInjectionPoint(23);
        v24.b = v24;
FuzzerInjectionPoint(24);
        return v25;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f22(-4294967295);
FuzzerInjectionPoint(27);
    return f18;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f18();
FuzzerInjectionPoint(30);
f18();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(32);
const v36 = f18()?.bind;
FuzzerInjectionPoint(33);
try { new v36(v10); } catch (e) {}