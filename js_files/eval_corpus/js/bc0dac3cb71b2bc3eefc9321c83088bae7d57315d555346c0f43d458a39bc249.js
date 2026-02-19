
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { this.DisposableStack(this, this, this, this); } catch (e) {}
FuzzerInjectionPoint(2);
const v3 = /abc?/musg;
FuzzerInjectionPoint(3);
const v4 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    const v8 = a6.unicodeSets;
FuzzerInjectionPoint(6);
    a6.multiline;
FuzzerInjectionPoint(7);
    const v12 = {

        p(a11) {
FuzzerInjectionPoint(9);
            return a6;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    function F13(a15, a16, a17) {
FuzzerInjectionPoint(13);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    F13[574] = F13;
FuzzerInjectionPoint(16);
    return v8;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f5(Uint8Array);
FuzzerInjectionPoint(19);
f5(v3);
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(21);
f5(v4);