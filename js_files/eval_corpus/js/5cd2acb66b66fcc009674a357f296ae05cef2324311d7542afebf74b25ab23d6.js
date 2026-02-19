
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = [4,6,-4294967297,-4096,51847];
FuzzerInjectionPoint(5);
[-1538587978,-9007199254740990,1073741824,-1,-23157,3,1321619685,9];

const v7 = [128,-10,1820905116,268435456,-1922898899,-12,-9,61407,0];
FuzzerInjectionPoint(7);
v7.__proto__ = F2;
FuzzerInjectionPoint(8);
try { F2(v5, 1000, WeakSet); } catch (e) {}
FuzzerInjectionPoint(9);
[-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(10);
function f17(a18, a19) {
FuzzerInjectionPoint(11);
    const v24 = {

        255: v7,

        f: F2,

        set c(a21) {
FuzzerInjectionPoint(15);
            let {"d":v22,...v23} = a18;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return arguments;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f17(f17);
FuzzerInjectionPoint(21);
new Float64Array();
FuzzerInjectionPoint(22);
[8,257,Float32Array];
FuzzerInjectionPoint(23);
[-1.7976931348623157e+308,5.209235480375991,1.7976931348623157e+308,-430740.67282223655,-3.0,-1.650959209726043e+308,1000000.0];
FuzzerInjectionPoint(24);
new BigInt64Array();
FuzzerInjectionPoint(25);
new BigInt64Array();
FuzzerInjectionPoint(26);
function F35() {
FuzzerInjectionPoint(27);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
v7[3943] = f17;
FuzzerInjectionPoint(30);
BigInt64Array instanceof Int32Array;
FuzzerInjectionPoint(31);
Reflect.construct(Int32Array, [1885314699,1073741824]);
FuzzerInjectionPoint(32);
[F35,F35,-4294967296,F35];
FuzzerInjectionPoint(33);
try {
FuzzerInjectionPoint(34);
const t0 = -0.0;
FuzzerInjectionPoint(35);
t0();
FuzzerInjectionPoint(36);
} catch (e) {}