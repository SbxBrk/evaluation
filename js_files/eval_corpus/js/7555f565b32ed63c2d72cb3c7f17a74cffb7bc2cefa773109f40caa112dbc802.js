
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [6.7527505431937165,1.405710121655098e+308,1.0,0.957643705921193,-9.73073933132904,-0.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function F2(a4) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return F2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(9);
const v7 = [0.610665372462778];
FuzzerInjectionPoint(10);
v7[0] = v7;
FuzzerInjectionPoint(11);
v7[70] = v0;
FuzzerInjectionPoint(12);
try { v0.toLocaleString(v7); } catch (e) {}
FuzzerInjectionPoint(13);