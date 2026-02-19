
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array(3118);
FuzzerInjectionPoint(2);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(3);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(4);
const v5 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(5);
new Uint8ClampedArray(1);
FuzzerInjectionPoint(6);
try { new Array(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(7);
const v18 = Array(122);
FuzzerInjectionPoint(8);
v18[40] = v18;
FuzzerInjectionPoint(9);
const v19 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(10);
const v20 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(11);
try { v20.slice(3118, 1); } catch (e) {}
FuzzerInjectionPoint(12);
const v22 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(13);
const v23 = v22[1];
FuzzerInjectionPoint(14);
function f25(a26, a27) {
FuzzerInjectionPoint(15);
    a26[79] = v5;
FuzzerInjectionPoint(16);
    a26[1] = a26;
FuzzerInjectionPoint(17);
    a27 ?? a27;
FuzzerInjectionPoint(18);
    Object.defineProperty(a26, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(19);
    const v29 = { 3: v20, [v18]: v19, __proto__: v18, ...v22 };
FuzzerInjectionPoint(20);
    v29[24] = 549187200;
FuzzerInjectionPoint(21);
    return v29;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
v23.length;
FuzzerInjectionPoint(24);
f25(v22);
FuzzerInjectionPoint(25);
const v32 = f25(v18);
FuzzerInjectionPoint(26);
const v33 = f25(v19);
FuzzerInjectionPoint(27);
try { v33.slice(v32, v33); } catch (e) {}
FuzzerInjectionPoint(28);