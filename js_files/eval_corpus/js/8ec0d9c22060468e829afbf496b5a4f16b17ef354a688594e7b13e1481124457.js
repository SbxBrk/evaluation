
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v2 = [1024];
FuzzerInjectionPoint(5);
Object.defineProperty(v2, "valueOf", { writable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    v5.constructor = f4;
FuzzerInjectionPoint(9);
    const v6 = v5.slice();
FuzzerInjectionPoint(10);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(11);
        const v8 = [];
FuzzerInjectionPoint(12);
        v8[1] = BigUint64Array;
FuzzerInjectionPoint(13);
        v8.push(v2);
FuzzerInjectionPoint(14);
        v8[0];
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return v6;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f11(a12) {
FuzzerInjectionPoint(19);
    return v2++;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f4[Symbol.species] = f11;
FuzzerInjectionPoint(22);
f4();
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);