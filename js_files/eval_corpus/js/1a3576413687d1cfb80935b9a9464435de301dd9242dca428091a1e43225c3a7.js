
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = RegExp.escape;
FuzzerInjectionPoint(2);
try { v1(); } catch (e) {}
FuzzerInjectionPoint(3);
const v3 = [-2.2250738585072014e-308,-129914.1924803746];
FuzzerInjectionPoint(4);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9(a10) {
FuzzerInjectionPoint(7);
    const v11 = a10 ?? a10;
FuzzerInjectionPoint(8);
    v11 ?? v11;
FuzzerInjectionPoint(9);
    const v13 = v11 ?? v11;
FuzzerInjectionPoint(10);
    const v14 = v13 ?? v13;
FuzzerInjectionPoint(11);
    v14 ?? v14;
FuzzerInjectionPoint(12);
    class C16 {

    }
FuzzerInjectionPoint(14);
    let v17;
FuzzerInjectionPoint(15);
    try { v17 = new C16(); } catch (e) {}
FuzzerInjectionPoint(16);
    try { v17.propertyIsEnumerable(); } catch (e) {}
FuzzerInjectionPoint(17);
    try { Float32Array.call(); } catch (e) {}
FuzzerInjectionPoint(18);
    try { Float32Array.propertyIsEnumerable(); } catch (e) {}
FuzzerInjectionPoint(19);
    try { new Float32Array(); } catch (e) {}
FuzzerInjectionPoint(20);
    const v23 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(21);
    try { v23.toReversed(); } catch (e) {}
FuzzerInjectionPoint(22);
    v23[94] = Float32Array;
FuzzerInjectionPoint(23);
    Object.defineProperty(v23, 82, { writable: true, enumerable: true, value: v23 });
FuzzerInjectionPoint(24);
    const v25 = v23.concat();
FuzzerInjectionPoint(25);
    const v26 = v25[82];
FuzzerInjectionPoint(26);
    try { v26.slice(v3, v3); } catch (e) {}
FuzzerInjectionPoint(27);
    const v28 = v26?.copyWithin;
FuzzerInjectionPoint(28);
    try { new v28(); } catch (e) {}
FuzzerInjectionPoint(29);
    let v30;
FuzzerInjectionPoint(30);
    try { v30 = C16.constructor(f4); } catch (e) {}
FuzzerInjectionPoint(31);
    v30.caller = v30;
FuzzerInjectionPoint(32);
    v30.arguments = v30;
FuzzerInjectionPoint(33);
    v30.length = v30;
FuzzerInjectionPoint(34);
    let v33;
FuzzerInjectionPoint(35);
    try { v33 = Int32Array.from(v25); } catch (e) {}
FuzzerInjectionPoint(36);
    v33[13];
FuzzerInjectionPoint(37);
    Int32Array[11] **= 256;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f9();
FuzzerInjectionPoint(40);
f9();
FuzzerInjectionPoint(41);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(42);
f9();