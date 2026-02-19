
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array();
FuzzerInjectionPoint(2);
const v3 = [3,2147483648,1073741824,8471,-579631482,12,10,0,-5];
FuzzerInjectionPoint(3);
9007199254740990n in v3;
FuzzerInjectionPoint(4);
const v8 = { maxByteLength: 257 };
FuzzerInjectionPoint(5);
Int32Array[56] = Int32Array;
FuzzerInjectionPoint(6);
const v13 = new Uint32Array(ArrayBuffer, 8, 257);
FuzzerInjectionPoint(7);
new Uint8ClampedArray(v3);
FuzzerInjectionPoint(8);
-Infinity;
FuzzerInjectionPoint(9);
[4,55404,634455331,8,1073741825,-4294967297,1073741823,6];
FuzzerInjectionPoint(10);
function f21() {
FuzzerInjectionPoint(11);
    (256).constructor.parseInt(v13);
FuzzerInjectionPoint(12);
    return 268435439;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f21();
FuzzerInjectionPoint(15);
f21();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(17);
f21();
FuzzerInjectionPoint(18);
[1239172974,-30240,1230246367,37445,-1024];
FuzzerInjectionPoint(19);
[0,1073741823,-12,2,4,268435441,-2147483649,96146232,47079];
FuzzerInjectionPoint(20);
function f31() {
FuzzerInjectionPoint(21);
    const v32 = [536870912,4];
FuzzerInjectionPoint(22);
    const v34 = new BigUint64Array();
FuzzerInjectionPoint(23);
    v34.filter(BigUint64Array);
FuzzerInjectionPoint(24);
    const v37 = 38813n << 38813n;
FuzzerInjectionPoint(25);
    v37 * v37;
FuzzerInjectionPoint(26);
    const v39 = v32[1];
FuzzerInjectionPoint(27);
    return v39 >>> v39;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f31();
FuzzerInjectionPoint(30);
f31();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(32);
f31();
FuzzerInjectionPoint(33);