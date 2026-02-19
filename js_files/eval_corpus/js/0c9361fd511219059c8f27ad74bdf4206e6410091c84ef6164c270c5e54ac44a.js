
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.9415470184845791,4.0,1000.0,-4.0,1000.0,-1.0,-52111.12740318,Infinity,1.4259183765595812e+308,0.6980793122527034];
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    v0.shift();
FuzzerInjectionPoint(4);
    v0.length *= 5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Float32Array[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(7);
function f9(a10) {
FuzzerInjectionPoint(8);
    const v11 = { [Float32Array]: Uint8Array };
FuzzerInjectionPoint(9);
    return Float32Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f9();
FuzzerInjectionPoint(12);
f9(5);
FuzzerInjectionPoint(13);
f9();
FuzzerInjectionPoint(14);