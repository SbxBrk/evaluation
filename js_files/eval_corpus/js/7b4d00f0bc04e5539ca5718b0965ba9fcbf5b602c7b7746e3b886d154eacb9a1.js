
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 2147483647;
FuzzerInjectionPoint(2);
class C4 extends Date {

    constructor(a6) {
FuzzerInjectionPoint(4);
        super(v1);
FuzzerInjectionPoint(5);
        v1 %= -4294967295;
FuzzerInjectionPoint(6);
        for (let v7 = 0; v7 < 100; v7++) {
FuzzerInjectionPoint(7);
            Date(v1);
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v9 = new C4(C4);
FuzzerInjectionPoint(12);
new C4();
FuzzerInjectionPoint(13);
new C4();
FuzzerInjectionPoint(14);
function f12() {
FuzzerInjectionPoint(15);
    return -4294967295;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new BigInt64Array(1876);
FuzzerInjectionPoint(18);
const v17 = [-Infinity,-3.0,-908.1986560703774,0.01019690004653151,-1.243461724394417e+307,1.0,1.6051524406560897e+308,-1000.0,NaN];
FuzzerInjectionPoint(19);
const v18 = [-1000000.0,-892.008044155704,0.5268205679540252,0.8181032004467159,854.2557257679302,-2.220446049250313e-16,1.0,-485.23640700516717,Infinity];
FuzzerInjectionPoint(20);
const v20 = {};
FuzzerInjectionPoint(21);
const v23 = v17 % Uint8Array;
FuzzerInjectionPoint(22);
let v24 = undefined;
FuzzerInjectionPoint(23);
function f25(a26) {
FuzzerInjectionPoint(24);
    const v27 = {};
FuzzerInjectionPoint(25);
    v27.b = v27;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
v24 = f25;
FuzzerInjectionPoint(28);
new Uint32Array();
FuzzerInjectionPoint(29);
class C33 {

    [v9] = 2.4749643264609624e+307;

    h;

    static #d = Int16Array;

    4294967296;

    static {
FuzzerInjectionPoint(35);
    }

    [-44937n];

    static #f = v23;

}
FuzzerInjectionPoint(39);
try { v18.reduce(C33, 522); } catch (e) {}