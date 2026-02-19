
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 55;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
try { Uint16Array.bind(); } catch (e) {}
FuzzerInjectionPoint(4);
new Uint16Array();
FuzzerInjectionPoint(5);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(7);
        const v10 = this.constructor;
FuzzerInjectionPoint(8);
        try { new v10(); } catch (e) {}
FuzzerInjectionPoint(9);
        [-536870912,208455575,9007199254740990,-1531401799];
FuzzerInjectionPoint(10);
        [9007199254740991,-2,536870887,-248127449];
FuzzerInjectionPoint(11);
        const v14 = [-65363,8,1941740838,-1847151067,-1,1094306077,22029,257];
FuzzerInjectionPoint(12);
        v14[5] = v14;
FuzzerInjectionPoint(13);
    }

    #valueOf(a16, a17, a18) {
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C6(v1);
FuzzerInjectionPoint(18);
new C6();
FuzzerInjectionPoint(19);
new C6(v1);
FuzzerInjectionPoint(20);
class C23 extends Map {

}
FuzzerInjectionPoint(22);
new C23();