
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array();
FuzzerInjectionPoint(2);
new Int16Array(12);
FuzzerInjectionPoint(3);
new Float32Array(7);
FuzzerInjectionPoint(4);
-2.0 | -2.0;
FuzzerInjectionPoint(5);
Uint8ClampedArray.BYTES_PER_ELEMENT = Uint8ClampedArray;
FuzzerInjectionPoint(6);
const v14 = new Uint8ClampedArray();
FuzzerInjectionPoint(7);
function f15(a16, a17) {
FuzzerInjectionPoint(8);
    a16 ?? a16;
FuzzerInjectionPoint(9);
    const v20 = ("63515").constructor;
FuzzerInjectionPoint(10);
    v20.length = v20;
FuzzerInjectionPoint(11);
    const v21 = v20.fromCodePoint("63515");
FuzzerInjectionPoint(12);
    v21[0] = v21;
FuzzerInjectionPoint(13);
    const v22 = v21.padStart("63515");
FuzzerInjectionPoint(14);
    gc.arguments = f15;
FuzzerInjectionPoint(15);
    v22.toLowerCase(gc(), Uint8ClampedArray);
FuzzerInjectionPoint(16);
    return a17;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
try { f15(4.135943128489572, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(19);
v14.toString = f15;
FuzzerInjectionPoint(20);
v14[643] = v14;
FuzzerInjectionPoint(21);