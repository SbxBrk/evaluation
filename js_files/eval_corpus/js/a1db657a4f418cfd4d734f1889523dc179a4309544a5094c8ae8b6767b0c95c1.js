
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(2);
new Uint8ClampedArray(257);
FuzzerInjectionPoint(3);
new Array(Uint8ClampedArray);
FuzzerInjectionPoint(4);
const v6 = Array(122);
FuzzerInjectionPoint(5);
const v7 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(6);
const v8 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(7);
function f10(a11, a12) {
FuzzerInjectionPoint(8);
    a11[1] = a11;
FuzzerInjectionPoint(9);
    Object.defineProperty(a11, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(10);
    return { __proto__: v6 };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f10.length;
FuzzerInjectionPoint(13);
f10(v8);
FuzzerInjectionPoint(14);
const v16 = f10(v6);
FuzzerInjectionPoint(15);
const v17 = f10(v7);
FuzzerInjectionPoint(16);
v17.slice(v16, v17);
FuzzerInjectionPoint(17);