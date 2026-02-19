
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        __proto__: 1000000.0,

        e: -4096,

        ...-4096,

        h: -4096,

        [-2.0]: -2.0,

        ...1000000.0,

        g: -2.0,

        b: -2.0,

        [-4096]: 1000000.0,

        a: -2.0,

    };
FuzzerInjectionPoint(14);
    v4.b = v4;
FuzzerInjectionPoint(15);
    return v4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
const v6 = f0();
FuzzerInjectionPoint(19);
const v7 = f0();
FuzzerInjectionPoint(20);
v7[Symbol.iterator] = f0;
FuzzerInjectionPoint(21);
const v12 = new Int32Array(7);
FuzzerInjectionPoint(22);
let v13;
FuzzerInjectionPoint(23);
try { v13 = v12.map(v7); } catch (e) {}
FuzzerInjectionPoint(24);
v13 ?? v13;
FuzzerInjectionPoint(25);
new Int32Array(3);
FuzzerInjectionPoint(26);
/\11/msgiy;
FuzzerInjectionPoint(27);
let v19 = 256;
FuzzerInjectionPoint(28);
v19 + v19;
FuzzerInjectionPoint(29);
Uint32Array.f = Uint32Array;
FuzzerInjectionPoint(30);
try { Uint32Array.call(v6); } catch (e) {}
FuzzerInjectionPoint(31);
const v25 = new Uint32Array(65535);
FuzzerInjectionPoint(32);
BigInt64Array.g = BigInt64Array;
FuzzerInjectionPoint(33);
function f27() {
FuzzerInjectionPoint(34);
    return v25;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
[v19,f27,...BigInt64Array] = f27();