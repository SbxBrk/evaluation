
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Set();
FuzzerInjectionPoint(2);
new Uint16Array();
FuzzerInjectionPoint(3);
4 - 4;
FuzzerInjectionPoint(4);
new Int16Array();
FuzzerInjectionPoint(5);
new BigInt64Array();
FuzzerInjectionPoint(6);
Uint16Array.length;
FuzzerInjectionPoint(7);
6 & 6;
FuzzerInjectionPoint(8);
const v22 = new Int16Array();
FuzzerInjectionPoint(9);
function f23() {
FuzzerInjectionPoint(10);
    for (let v24 = 0; v24 < 5; v24++) {
FuzzerInjectionPoint(11);
        v24.toLocaleUpperCase();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return BigInt64Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v22.toString = f23;
FuzzerInjectionPoint(16);
try { v22.toString(); } catch (e) {}
FuzzerInjectionPoint(17);
const v27 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(18);
v27[8] = v27;
FuzzerInjectionPoint(19);
Uint16Array[9] = v27;
FuzzerInjectionPoint(20);
const v28 = [-16787,-1098236850];
FuzzerInjectionPoint(21);
[1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(22);
function F30(a32, a33) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
    a33[Symbol] = f23;
FuzzerInjectionPoint(25);
    a33.flat();
FuzzerInjectionPoint(26);
    try { a32.toString(); } catch (e) {}
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
new F30(v28, v27);
FuzzerInjectionPoint(29);
new F30(v27, v27);
FuzzerInjectionPoint(30);
gc();
FuzzerInjectionPoint(31);