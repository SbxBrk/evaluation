
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(187);
FuzzerInjectionPoint(2);
new BigInt64Array(3);
FuzzerInjectionPoint(3);
const v8 = new Uint8ClampedArray(2354);
FuzzerInjectionPoint(4);
v8[1367] = v8;
FuzzerInjectionPoint(5);
try { ("trunc").match("trunc"); } catch (e) {}
FuzzerInjectionPoint(6);
try { Uint32Array.bind(v2); } catch (e) {}
FuzzerInjectionPoint(7);
new Uint32Array(4081);
FuzzerInjectionPoint(8);
function f18() {
FuzzerInjectionPoint(9);
    const v20 = ("unscopables").trim();
FuzzerInjectionPoint(10);
    try { v20.startsWith("unscopables"); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f18();
FuzzerInjectionPoint(13);
f18();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f18);
FuzzerInjectionPoint(15);
f18();
FuzzerInjectionPoint(16);