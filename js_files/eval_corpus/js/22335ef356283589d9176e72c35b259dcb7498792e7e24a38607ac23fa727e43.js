
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
512 != 512;
FuzzerInjectionPoint(2);
-4294967296 >> -4294967296;
FuzzerInjectionPoint(3);
-Infinity;
FuzzerInjectionPoint(4);
new Uint8Array(4);
FuzzerInjectionPoint(5);
try { new Float32Array(527349.6930495792, 527349.6930495792, Float32Array); } catch (e) {}
FuzzerInjectionPoint(6);
new Float32Array(220);
FuzzerInjectionPoint(7);
0 << 0;
FuzzerInjectionPoint(8);
function f21() {
FuzzerInjectionPoint(9);
    try { ("o").lastIndexOf(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(10);
    const t9 = "o";
FuzzerInjectionPoint(11);
    t9[1] ^= 0;
FuzzerInjectionPoint(12);
    class C26 {

    }
FuzzerInjectionPoint(14);
    function f27(a28, a29, a30, a31) {
FuzzerInjectionPoint(15);
        const v32 = {};
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    Array.isArray(1820);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f21();
FuzzerInjectionPoint(20);
f21();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(22);
f21();