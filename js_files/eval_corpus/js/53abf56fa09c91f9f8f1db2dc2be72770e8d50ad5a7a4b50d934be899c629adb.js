
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v19 = {

        get c() {
FuzzerInjectionPoint(4);
            [3.0,-2.0,NaN,1000000000000.0,-1000000000.0,0.5790936746751502,-817.7154117167224,2.220446049250313e-16];
FuzzerInjectionPoint(5);
            [2.0,2.1551177413186495e+306,Infinity,-281293.76326239645,2.2250738585072014e-308,2.0,1.0,0.09375853058266359,-4.0,-4.0];
FuzzerInjectionPoint(6);
            [0.959658789226344,-1.402238604165626e+308,Infinity,1.0,2.0,330978.7090220079,0.0,-1000.0];
FuzzerInjectionPoint(7);
            const v13 = a4 - 39378n;
FuzzerInjectionPoint(8);
            const v14 = ~this;
FuzzerInjectionPoint(9);
            const v15 = Math.ceil(this);
FuzzerInjectionPoint(10);
            Math.pow(v14, a4);
FuzzerInjectionPoint(11);
            39378n ?? -663181181;
FuzzerInjectionPoint(12);
            -663181181 * v13;
FuzzerInjectionPoint(13);
            return v15;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v19;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v20 = f3(39378n, -26334n);
FuzzerInjectionPoint(19);
f3(-26334n, v20);
FuzzerInjectionPoint(20);
const t18 = f3(-26334n, 128n);
FuzzerInjectionPoint(21);
t18.__proto__ = v20;
FuzzerInjectionPoint(22);
[1];
FuzzerInjectionPoint(23);
[-9007199254740991,13,-2147483648,47982,-1660448776,512,-5];
FuzzerInjectionPoint(24);
[2147483648,-536870912,-36772,9007199254740990,1821992853,-1];
FuzzerInjectionPoint(25);
new BigInt64Array(129);
FuzzerInjectionPoint(26);
new Int32Array(255);
FuzzerInjectionPoint(27);
new BigUint64Array(4);
FuzzerInjectionPoint(28);
function f37(a38, a39, a40) {
FuzzerInjectionPoint(29);
    const v41 = a40 >>> a40;
FuzzerInjectionPoint(30);
    const v42 = v41 * v41;
FuzzerInjectionPoint(31);
    function F43(a45, a46) {
FuzzerInjectionPoint(32);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    const v47 = new F43(v42, F43);
FuzzerInjectionPoint(35);
    Object.defineProperty(v47, "e", { writable: true, enumerable: true, value: v42 });
FuzzerInjectionPoint(36);
    v47.e = v47;
FuzzerInjectionPoint(37);
    return v41;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v48 = f37();
FuzzerInjectionPoint(40);
f37(v48, f37, 268435456);
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f37);
FuzzerInjectionPoint(42);
f37(268435456, v48, v48);