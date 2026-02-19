
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    return 257;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    function f10(a11, a12) {
FuzzerInjectionPoint(8);
        return v6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(f7, Symbol.species, { get: f9 });
FuzzerInjectionPoint(13);
const v15 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(14);
v15.constructor = f7;
FuzzerInjectionPoint(15);
const v16 = v15.flat(257);
FuzzerInjectionPoint(16);
const v20 = new SharedArrayBuffer(1024, { maxByteLength: 2018 });
FuzzerInjectionPoint(17);
const v22 = new Uint16Array(v20);
FuzzerInjectionPoint(18);
v22.set(v16);
FuzzerInjectionPoint(19);