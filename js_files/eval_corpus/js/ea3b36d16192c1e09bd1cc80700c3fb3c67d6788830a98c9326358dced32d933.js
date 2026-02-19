
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-39501,129,10,-9223372036854775808,-4294967297,52965,-639237984,8,4294967296,362170101];
FuzzerInjectionPoint(2);
const v1 = [62410195,-9007199254740991,-1024,10,-8,-65536,-6274,-11];
FuzzerInjectionPoint(3);
const v2 = [104402033,268435456,850140219];
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f4() {
FuzzerInjectionPoint(8);
    return v1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
11n ^ 11n;
FuzzerInjectionPoint(11);
const v9 = Symbol.toPrimitive;
FuzzerInjectionPoint(12);
try { BigInt64Array.bind(11n); } catch (e) {}
FuzzerInjectionPoint(13);
const v12 = new BigInt64Array();
FuzzerInjectionPoint(14);
try { v12.at(v9); } catch (e) {}
FuzzerInjectionPoint(15);
function f14() {
FuzzerInjectionPoint(16);
    return 6.483025321840426;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f17() {
FuzzerInjectionPoint(19);
    return 6n;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
[10,3,-504804870,-188477598,1000,49811];
FuzzerInjectionPoint(22);
[9,268435456,536870889,65535,512,-1,-2,-4096,1879010743];
FuzzerInjectionPoint(23);
const t20 = "symbol";
FuzzerInjectionPoint(24);
t20[1] = "symbol";
FuzzerInjectionPoint(25);
class C21 {

}
FuzzerInjectionPoint(27);
Symbol.for(Symbol);
FuzzerInjectionPoint(28);
[C21,4.337963769268121];
FuzzerInjectionPoint(29);
const v28 = [8,1024,23499,268435441,268435439,54851];
FuzzerInjectionPoint(30);
try { v28.reverse(); } catch (e) {}
FuzzerInjectionPoint(31);
const v31 = Symbol.toPrimitive;
FuzzerInjectionPoint(32);
class C33 {

}
FuzzerInjectionPoint(34);
const v35 = [];
FuzzerInjectionPoint(35);
function f36() {
FuzzerInjectionPoint(36);
    const v41 = {

        g: -1.7647540576263591e+308,

        ...C33,

        valueOf() {
FuzzerInjectionPoint(40);
            this.getOwnPropertySymbols = this;
FuzzerInjectionPoint(41);
            const v39 = ("dNd").small();
FuzzerInjectionPoint(42);
            try { v39.charAt(v31); } catch (e) {}
FuzzerInjectionPoint(43);
            const t3 = "dNd";
FuzzerInjectionPoint(44);
            t3[3] ||= v35;
FuzzerInjectionPoint(45);
        },

    };
FuzzerInjectionPoint(47);
    v41.getOwnPropertySymbols = v0;
FuzzerInjectionPoint(48);
    const v42 = v41.valueOf(v41, v28, 64);
FuzzerInjectionPoint(49);
    v42 ?? v42;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f36 ?? f36;
FuzzerInjectionPoint(52);
for (let v45 = 0; v45 < 100; v45++) {
FuzzerInjectionPoint(53);
    v45 + v45;
FuzzerInjectionPoint(54);
    f36();
FuzzerInjectionPoint(55);
    const v52 = new ArrayBuffer(64, {});
FuzzerInjectionPoint(56);
    new Float32Array(v52);
FuzzerInjectionPoint(57);
}