
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/;
FuzzerInjectionPoint(2);
const v1 = /\x60/mdviy;
FuzzerInjectionPoint(3);
const v2 = /Pg/vs;
FuzzerInjectionPoint(4);
function F3(a5, a6) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    this.c = a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3(v2, v0, F3, v0);
FuzzerInjectionPoint(9);
new F3(v0, v1);
FuzzerInjectionPoint(10);
new F3(v1, v0);
FuzzerInjectionPoint(11);
new Int16Array(2477);
FuzzerInjectionPoint(12);
new Int32Array(173);
FuzzerInjectionPoint(13);
new Uint8Array(4294967295);
FuzzerInjectionPoint(14);
function f20(a21, a22) {
FuzzerInjectionPoint(15);
    return 4096;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f23() {
FuzzerInjectionPoint(18);
    return f23;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
Object.defineProperty(f23, "toString", { writable: true, configurable: true, enumerable: true, value: f20 });
FuzzerInjectionPoint(21);
function f25() {
FuzzerInjectionPoint(22);
    const v26 = f23 - f23;
FuzzerInjectionPoint(23);
    const v28 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(24);
    v28?.[v26] >> f23;
FuzzerInjectionPoint(25);
    function f31() {
FuzzerInjectionPoint(26);
        const v32 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(27);
        for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(28);
            const v34 = v33 - v33;
FuzzerInjectionPoint(29);
            ArrayBuffer.length;
FuzzerInjectionPoint(30);
            try { Int32Array(v32, v32, v34); } catch (e) {}
FuzzerInjectionPoint(31);
            const v39 = new Int32Array();
FuzzerInjectionPoint(32);
            let v40;
FuzzerInjectionPoint(33);
            try { v40 = v39.map(); } catch (e) {}
FuzzerInjectionPoint(34);
            v40 ?? v40;
FuzzerInjectionPoint(35);
            [536870887,6];
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    f31();
FuzzerInjectionPoint(39);
    f31();
FuzzerInjectionPoint(40);
    %OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(41);
    f31();
FuzzerInjectionPoint(42);
    return Float32Array;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f25();
FuzzerInjectionPoint(45);
f25();
FuzzerInjectionPoint(46);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(47);
f25();
FuzzerInjectionPoint(48);